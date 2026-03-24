# React - First Principles

## Before React - what problem are we solving?

The browser renders HTML:

```html
<h1>Hello</h1>
<input />
<p></p>
```

To make it interactive, we add JavaScript:

```js
const input = document.querySelector('input')
const text = document.querySelector('p')

input.addEventListener('input', () => {
  text.textContent = `Hello ${input.value}`
})
```

This works.

But notice what we’re doing:

* reading from the DOM
* finding elements
* manually updating other elements

As the UI grows, this becomes harder to manage. Things fall out of sync.



## The shift

Instead of asking:

> How do I update the DOM?

React asks:

> What should the UI look like for this data?



## Components

A React component is just a function that returns UI:

```jsx
function App() {
  return <h1>Hello</h1>
}
```

React runs this function and renders the result.

## How the app actually runs

There is a simple flow behind the scenes:

```
index.html → main.jsx → App.jsx
```

### 1. index.html

```html
<div id="root"></div>
```

This is just an empty container. React will take control of it.

### 2. main.jsx

```jsx
createRoot(document.getElementById('root')).render(
  <App />
)
```

This is where React starts.

* it finds the `root` div
* it renders your `App` component inside it

### 3. App.jsx

```jsx
function App() {
  return <h1>Hello</h1>
}
```

This is where your UI lives.

When React runs your app:

* it calls `App()`
* takes the returned JSX
* puts it inside the `root` div

### Mental model

Think of it as:

* **HTML** gives React a place to render
* **main.jsx** starts React
* **App.jsx** defines what the UI should be

Everything you build will live inside components like `App`.


## State

State is data that can change over time.

```jsx
import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <button onClick={() => setCount(count + 1)}>
      Count is {count}
    </button>
  )
}
```

When state changes:

* the component runs again
* new UI is returned
* React updates the screen

You are not updating the DOM manually.



## State drives the UI

From your example:

```jsx
const [name, setName] = useState('Bob')

<input
  value={name}
  onChange={(e) => setName(e.target.value)}
/>

<p>Hello {name}</p>
```

One piece of state (`name`) controls multiple parts of the UI.

Change the state once, everything updates.



## Rendering lists

React often renders UI from data.

```jsx
<ul>
  {products.map(product => (
    <li key={product.id}>
      {product.name} - {product.stock}
    </li>
  ))}
</ul>
```

* `map` turns data into UI
* each item becomes JSX
* `key` helps React track items between renders



## Conditional rendering

Sometimes state changes *what* is shown.

```jsx
if (!showOOS && product.stock === 0) {
  return null
}
```

Returning `null` means:

> render nothing for this item

This is what your toggle does:

* state changes
* the component runs again
* different items are returned



## Props

Data can come from outside the component:

```jsx
function App({ products }) {
```

```jsx
<App products={products} />
```

* **props** = data passed in
* **state** = data managed inside

Together, they control the UI.



## Key takeaway

React is built on one idea:

* your component returns UI based on **state and props**
* when state changes, the component runs again
* React updates the UI automatically

You are not telling the DOM what to do.

You are describing:

> “Given this data, this is what the UI should look like.”
