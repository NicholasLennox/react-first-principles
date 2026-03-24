# Kata: Movie Watchlist with React State

You are building a very small movie watchlist.

The goal of this kata is to understand how **React re-renders based on state**, and how **props are used to pass data into a component**.

You should focus on:

* `useState`
* rendering lists with `map`
* conditional rendering
* understanding that the UI is a function of state

# Setup

Create a new React app using Vite:

```bash
npm create vite@latest movie-app -- --template react
```

# Domain

You are working with a list of movies.

Each movie has:

* `id`
* `title`
* `genre`
* `watched` (true or false)

# What to build

You will build a single component app that:

* receives movies as **props**
* stores a small piece of **state**
* renders a list of movies
* conditionally hides or shows some of them

# Step 1: Add movie data

In your `main.jsx`, create an array of movies:

```js
const movies = [
  { id: 1, title: 'Inception', genre: 'Sci-Fi', watched: true },
  { id: 2, title: 'Interstellar', genre: 'Sci-Fi', watched: false },
  { id: 3, title: 'The Dark Knight', genre: 'Action', watched: true },
  { id: 4, title: 'Parasite', genre: 'Drama', watched: false },
  { id: 5, title: 'Whiplash', genre: 'Drama', watched: true }
]
```

Pass this array into your `App` component as a prop.

# Step 2: Render the movies

Inside `App`, render all movies in a list.

Each movie should display:

* title
* genre
* watched status

Example output:

```
Inception - Sci-Fi - Watched
Interstellar - Sci-Fi - Not watched
```

# Step 3: Add state

Create a piece of state:

```js
const [showWatched, setShowWatched] = useState(true)
```

Add a button that toggles this state.

The button text should change depending on the state:

* "Hide watched"
* "Show watched"

# Step 4: Conditional rendering

When rendering the list:

* If `showWatched` is false, do **not render movies that are watched**
* If `showWatched` is true, show all movies

You should handle this inside your `map`.

# Reflection

Answer these briefly

1. What happens in React when state changes?
2. Why does returning `null` inside `map` remove something from the UI?
3. Where do the movies come from: state or props?
4. What part of the code decides what is shown on screen?
