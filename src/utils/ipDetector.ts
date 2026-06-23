export type AccessType = 'internal' | 'external'

export interface IpInfo {
  type: AccessType
  ip: string
  isDomain: boolean
}

const INTERNAL_IP_RANGES = [
  /^10\./,
  /^172\.(1[6-9]|2[0-9]|3[0-1])\./,
  /^192\.168\./,
  /^127\./,
  /^169\.254\./,
  /^fc00:/,
  /^fe80:/
]

export function isInternalIp(ip: string): boolean {
  const normalizedIp = ip.toLowerCase().trim()
  return INTERNAL_IP_RANGES.some(range => range.test(normalizedIp))
}

export function parseHost(host: string): IpInfo {
  const isIp = /^(\d{1,3}\.){3}\d{1,3}$/.test(host) || /^[0-9a-fA-F:.]+$/.test(host)
  
  if (isIp) {
    return {
      type: isInternalIp(host) ? 'internal' : 'external',
      ip: host,
      isDomain: false
    }
  }
  
  return {
    type: 'external',
    ip: host,
    isDomain: true
  }
}

export function detectAccessType(): IpInfo {
  const host = window.location.hostname
  return parseHost(host)
}
