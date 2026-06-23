import type { IpInfo } from '../utils/ipDetector'

interface AccessStatusProps {
  info: IpInfo
}

export function AccessStatus({ info }: AccessStatusProps) {
  const statusText = info.type === 'internal' ? '内网访问' : '公网访问'
  const statusColor = info.type === 'internal' ? 'bg-green-500' : 'bg-blue-500'
  const domainText = info.isDomain ? `(域名: ${info.ip})` : `(IP: ${info.ip})`

  return (
    <div className={`access-status ${statusColor}`}>
      <span className="status-text">{statusText}</span>
      <span className="status-detail">{domainText}</span>
    </div>
  )
}
