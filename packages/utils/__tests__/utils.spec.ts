import { describe, expect, it } from 'vitest'
import {
  WDesignVueResolver,
  capitalize,
  chunk,
  isEmail,
  isURL,
  pick,
  slugify,
  unique,
  withInstall
} from '@w-design/utils'
import { isDef, isFunction, isObject, isString, toCamelCase } from '@w-design/components/_utils'

describe('@w-design/utils', () => {
  it('string and array helpers work properly', () => {
    expect(capitalize('button')).toBe('Button')
    expect(slugify('Hello World!')).toBe('hello-world')
    expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]])
    expect(unique([1, 2, 2, 3])).toEqual([1, 2, 3])
    expect(pick({ a: 1, b: 2, c: 3 }, ['a', 'c'])).toEqual({ a: 1, c: 3 })
    expect(isEmail('user@example.com')).toBe(true)
    expect(isEmail('invalid')).toBe(false)
    expect(isURL('https://example.com')).toBe(true)
    expect(isURL('not-a-url')).toBe(false)
  })

  it('WDesignVueResolver resolves W-prefixed components', () => {
    const resolver = WDesignVueResolver()
    expect(resolver.resolve('WButton')).toMatchObject({
      name: 'WButton',
      from: 'w-design-vue'
    })
    expect(resolver.resolve('OtherComp')).toBeUndefined()
  })

  it('withInstall attaches install method', () => {
    const comp = withInstall({ name: 'WTestComp' })
    expect(typeof comp.install).toBe('function')
  })
})

describe('@w-design/components/_utils', () => {
  it('type guards work as expected', () => {
    expect(isString('hello')).toBe(true)
    expect(isString(123)).toBe(false)
    expect(isObject({})).toBe(true)
    expect(isObject(null)).toBe(false)
    expect(isDef(0)).toBe(true)
    expect(isDef(undefined)).toBe(false)
    expect(isFunction(() => {})).toBe(true)
    expect(toCamelCase('w-input-number')).toBe('wInputNumber')
  })
})
