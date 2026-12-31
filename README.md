# Meals-Listing-Interface-By-React

A React app that shows rice meals fetched from the FreeAPI meals endpoint.

## Live Link

https://react-meals-listing-phi.vercel.app

## Tech stack

React 19, Vite, Fetch API

## Features

- Lists up to 10 meals
- Meal image, category and area
- Ingredients, cooking steps and tags
- YouTube and source links when available
- Loading state

## How it works

1. `useEffect` fetches the meals when the page loads.
2. The result is stored with `useState`.
3. `map()` creates a `MealCard` for each meal.
4. `MealCard` builds the ingredient and step lists from the API data.

## Run locally

You need Node.js 22.13+ and pnpm.

```bash
git clone [https://github.com/HiteshChoudhary4554/Meals-Listing-Interface-By-React.git](https://github.com/HiteshChoudhary4554/Meals-Listing-Interface-By-React.git)
cd Meals-Listing-Interface-By-React
pnpm install
pnpm dev
