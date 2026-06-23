import { useState, useEffect, useCallback } from 'react'
import { ServiceCard } from './ServiceCard'
import { AccessStatus } from './AccessStatus'
import { detectAccessType, type IpInfo } from '../utils/ipDetector'
import { loadConfig, subscribe, startPolling, stopPolling, getServicesByAccessType, type Config, type Service } from '../utils/configLoader'

export function NavigationPage() {
  const [config, setConfig] = useState<Config | null>(null)
  const [accessInfo] = useState<IpInfo>(detectAccessType())
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function init() {
      try {
        setLoading(true)
        setError(null)
        const loadedConfig = await loadConfig()
        setConfig(loadedConfig)
        startPolling(3000)
      } catch (err) {
        setError(err instanceof Error ? err.message : '加载配置失败')
      } finally {
        setLoading(false)
      }
    }
    init()

    return () => {
      stopPolling()
    }
  }, [])

  useEffect(() => {
    const unsubscribe = subscribe(setConfig)
    return unsubscribe
  }, [])

  const handleRefresh = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const loadedConfig = await loadConfig()
      setConfig(loadedConfig)
    } catch (err) {
      setError(err instanceof Error ? err.message : '刷新配置失败')
    } finally {
      setLoading(false)
    }
  }, [])

  const services: (Service & { url: string })[] = config
    ? getServicesByAccessType(config, accessInfo.type)
    : []

  return (
    <div className="navigation-page">
      <header className="header">
        <h1 className="title">服务导航</h1>
        <div className="header-actions">
          <AccessStatus info={accessInfo} />
          <button className="refresh-btn" onClick={handleRefresh} disabled={loading}>
            {loading ? '刷新中...' : '🔄 刷新'}
          </button>
        </div>
      </header>

      {error && (
        <div className="error-message">
          ⚠️ {error}
        </div>
      )}

      {loading ? (
        <div className="loading">
          <div className="spinner"></div>
          <p>加载中...</p>
        </div>
      ) : (
        <div className="services-grid">
          {services.map((service, index) => (
            <ServiceCard key={`${service.name}-${index}`} service={service} />
          ))}
        </div>
      )}

      <footer className="footer">
        <p>基于配置文件自动生成 · 支持热加载</p>
      </footer>
    </div>
  )
}
