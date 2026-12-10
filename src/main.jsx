import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import 'lenis/dist/lenis.css'
import './styles/global.css'
import './styles/premium.css'

createRoot(document.getElementById('root')).render(<App />)
