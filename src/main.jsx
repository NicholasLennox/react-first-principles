import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const products = [
  { id: 1, name: 'Milk', stock: 10 },
  { id: 2, name: 'Bread', stock: 5 },
  { id: 3, name: 'Eggs', stock: 0 },
  { id: 4, name: 'Apple', stock: 15 },
  { id: 5, name: 'Potatoe', stock: 20 }
]

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Pass data into the App component using props */}
    <App products={products} />
  </StrictMode>,
)
