import yaml from 'js-yaml'
import type { AccessType } from './ipDetector'

export interface Service {
  name: string
  icon: string
  internal_url: string
  external_url: string
}

export interface Config {
  services: Service[]
}

type ConfigCallback = (config: Config) => void

let currentConfig: Config | null = null
const callbacks: ConfigCallback[] = []
let configETag: string | null = null

const CONFIG_URL = '/config/services.yml'

export async function loadConfig(): Promise<Config> {
  const response = await fetch(CONFIG_URL, {
    headers: configETag ? { 'If-None-Match': configETag } : {}
  })

  if (response.status === 304 && currentConfig) {
    return currentConfig
  }

  if (!response.ok) {
    throw new Error(`Failed to load config: ${response.status}`)
  }

  configETag = response.headers.get('ETag') || null
  const text = await response.text()
  currentConfig = yaml.load(text) as Config
  return currentConfig
}

export function subscribe(callback: ConfigCallback): () => void {
  callbacks.push(callback)
  if (currentConfig) {
    callback(currentConfig)
  }
  return () => {
    const index = callbacks.indexOf(callback)
    if (index > -1) {
      callbacks.splice(index, 1)
    }
  }
}

function notifyCallbacks(config: Config) {
  callbacks.forEach(callback => callback(config))
}

let pollInterval: number | null = null

export function startPolling(interval: number = 3000): void {
  if (pollInterval) {
    clearInterval(pollInterval)
  }
  pollInterval = window.setInterval(async () => {
    try {
      const config = await loadConfig()
      if (config !== currentConfig) {
        currentConfig = config
        notifyCallbacks(config)
      }
    } catch {
    }
  }, interval)
}

export function stopPolling(): void {
  if (pollInterval) {
    clearInterval(pollInterval)
    pollInterval = null
  }
}

export function getServicesByAccessType(config: Config, accessType: AccessType): (Service & { url: string })[] {
  return config.services.map(service => ({
    ...service,
    url: accessType === 'internal' ? service.internal_url : service.external_url
  }))
}
