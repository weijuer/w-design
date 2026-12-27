import { describe, expect, it, vi } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { useCollapse } from '@w-design/components/collapse/src/useCollapse'
import Step from '@w-design/components/guide/src/Step.vue'
import { useTable } from '@w-design/components/table/src/useTable'
import { alert, message, modal, toast } from 'w-design-vue'

describe('w-design-vue component behaviors & imperative APIs', () => {
  it('supports accordion and multi-expand modes in useCollapse', () => {
    const emitMulti = vi.fn()
    const multi = useCollapse({ accordion: false } as any, emitMulti)

    expect(multi.isExpanded('a')).toBe(false)
    multi.toggle('a', true)
    expect(multi.isExpanded('a')).toBe(true)
    multi.toggle('b', true)
    expect(multi.isExpanded('a')).toBe(true)
    expect(multi.isExpanded('b')).toBe(true)
    multi.toggle('a', false)
    expect(multi.isExpanded('a')).toBe(false)
    expect(multi.isExpanded('b')).toBe(true)

    const emitAcc = vi.fn()
    const acc = useCollapse({ accordion: true } as any, emitAcc)
    expect(acc.isExpanded('a')).toBe(false)
    acc.toggle('a', true)
    expect(acc.isExpanded('a')).toBe(true)
    acc.toggle('b', true)
    expect(acc.isExpanded('a')).toBe(false)
    expect(acc.isExpanded('b')).toBe(true)
    acc.toggle('b', false)
    expect(acc.isExpanded('b')).toBe(false)
  })

  it('sorts rows and respects disabledKeys in useTable', () => {
    const emit = vi.fn()
    const columns = [
      { key: 'name', label: 'Name', name: 'name' },
      { key: 'score', label: 'Score', name: 'score', sorter: true }
    ]
    const rows = [
      { key: '1', name: 'A', score: 80 },
      { key: '2', name: 'B', score: 95 },
      { key: '3', name: 'C', score: 70 }
    ]

    const table = useTable(
      {
        columns,
        rows,
        rowKey: 'key',
        disabledKeys: ['2'],
        selectionMode: 'multiple'
      } as any,
      emit
    )

    expect(table.dataSource.value[1].disabled).toBe(true)
    table.onSorterClick(columns[1])
    expect(table.dataSource.value.map((r: any) => r.score)).toEqual([70, 80, 95])
    table.onSorterClick(columns[1])
    expect(table.dataSource.value.map((r: any) => r.score)).toEqual([95, 80, 70])
  })

  it('keeps imperative APIs SSR-safe in Node environment', async () => {
    expect(() => message.primary('hello').close()).not.toThrow()
    expect(() => alert.primary('banner').close()).not.toThrow()
    const t1 = toast.success({ title: 'Saved 1' })
    const t2 = toast.error({ title: 'Err 2', message: 'Merged notification API' })
    expect(t1.id).not.toBe(t2.id)
    expect(() => toast.closeAll()).not.toThrow()
    await expect(modal.confirm({ title: 'Confirm', content: 'Are you sure?' })).resolves.toBe(false)
  })

  it('flips WGuide Step placement to avoid overlapping target near bottom-right edge', async () => {
    vi.stubGlobal('window', { innerWidth: 420, innerHeight: 600 })
    try {
      const app = createSSRApp({
        render: () =>
          h(Step, {
            header: '代理 / VPN',
            content: '支持 Clash 订阅解析',
            direction: 'bottom'
          })
      })
      app.provide('guide', {
        active: 7,
        total: 9,
        isFirst: false,
        isLast: false,
        targetRect: { top: 500, left: 365, width: 36, height: 36 }
      })
      const html = await renderToString(app)
      expect(html).toContain('w-step left')
      expect(html).toContain('left:71px')

      const bottomCenterApp = createSSRApp({
        render: () =>
          h(Step, {
            header: '底部按钮',
            content: '自动向上翻转避免遮挡',
            direction: 'bottom'
          })
      })
      bottomCenterApp.provide('guide', {
        active: 0,
        total: 2,
        isFirst: true,
        isLast: false,
        targetRect: { top: 500, left: 180, width: 60, height: 36 }
      })
      const bottomCenterHtml = await renderToString(bottomCenterApp)
      expect(bottomCenterHtml).toContain('w-step top')
      expect(bottomCenterHtml).toContain('top:346px')
    } finally {
      vi.unstubAllGlobals()
    }
  })
})
