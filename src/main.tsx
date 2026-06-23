import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { NavigationPage } from './components/NavigationPage'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <NavigationPage />
  </StrictMode>
)
