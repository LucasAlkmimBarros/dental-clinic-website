import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import { guide } from './clinic'
import { startAnalytics } from './analytics'
import './index.css'

const root = document.getElementById('root')!
const isGuide = [guide, guide.slice(0, -1), guide + 'index.html'].includes(location.pathname)
const app = <App isGuide={isGuide} />
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
startAnalytics()
