import { useState } from 'react'
import './App.css'

// products comes from main.jsx via props
function App({ products }) {

  // state controls what is shown in the UI
  const [showOOS, setShowOOS] = useState(true)

  return (
    <div id="center">
      <button
        // update state -> React re-runs the component -> UI changes
        onClick={() => setShowOOS(!showOOS)}
      >
        {showOOS ? 'Hide out of stock' : 'Show out of stock'}
      </button>

      <ul>
        {products.map(product => {

          // returning null means "render nothing" for this item
          if (!showOOS && product.stock === 0) {
            return null
          }

          return (
            // key helps React track items between renders
            <li key={product.id}>
              {product.name} - {product.stock}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default App