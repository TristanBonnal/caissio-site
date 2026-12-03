export const revealRootMargin = '0px 0px -8% 0px'

export function isBelowFold(element: Element) {
  return element.getBoundingClientRect().top > window.innerHeight
}
