export function useNamespace(block: string, namespace = 'w') {
  const b = (blockSuffix = '') =>
    blockSuffix ? `${namespace}-${block}-${blockSuffix}` : `${namespace}-${block}`
  const e = (element: string) => `${namespace}-${block}__${element}`
  const m = (modifier: string) => `${namespace}-${block}--${modifier}`
  const is = (state: string, active = true) => (active ? `is-${state}` : '')

  return {
    namespace,
    b,
    e,
    m,
    is
  }
}
