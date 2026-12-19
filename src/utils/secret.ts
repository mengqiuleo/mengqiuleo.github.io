const map: Record<string, string> = {
  1: '!',
  2: '@',
  3: '#',
  4: '$',
  5: '%',
  6: '^',
  7: '&',
  8: '*',
  9: '(',
  0: ')',
}

const reverseMap: Record<string, string> = {}

Object.keys(map).forEach((n) => {
  reverseMap[map[n]] = n
})

function getHost() {
  const { host = 'mengqiuleo.github.io' } = window.config
  const { port, hostname } = window.location

  if (port) {
    return host
  }
  return hostname
}

export const en = (token: string, host = getHost()): string => {
  const m = token.split('').map((s) => map[s] || s).join('')
  const b = window.btoa(host)
  return m + b
}

export const de = (mix: string): string => {
  const b = window.btoa(getHost())
  return mix
    .split(b)[0]
    .split('')
    .map((s) => reverseMap[s] || s).join('')
}

window.encrypt = en
