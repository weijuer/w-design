import { describe, expect, it, vi } from 'vitest'
import { useCollapse } from '@w-design/components/collapse/src/useCollapse'
import { useTable } from '@w-design/components/table/src/useTable'
import { alert, message, modal, notification } from 'w-design-vue'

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
    expect(() => notification.primary({ title: 'hi', message: 'msg' }).close()).not.toThrow()
    expect(() => alert.primary('banner').close()).not.toThrow()
    await expect(modal.confirm({ title: 'Confirm', content: 'Are you sure?' })).resolves.toBe(false)
  })
})
