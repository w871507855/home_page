import type { Service } from '../utils/configLoader'

interface ServiceCardProps {
  service: Service & { url: string }
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <a
      href={service.url}
      target="_blank"
      rel="noopener noreferrer"
      className="service-card"
    >
      <div className="service-icon">{service.icon}</div>
      <div className="service-name">{service.name}</div>
      <div className="service-url">{service.url}</div>
    </a>
  )
}
