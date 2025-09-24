import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Calculator from './Calculator in React/Calculator'

createRoot(document.getElementById('root')).render(
  <StrictMode>
  <Calculator></Calculator>
  </StrictMode>,
)

