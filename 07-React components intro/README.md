# Introduction to React components

This is the first app in the React components learning section. It introduces function components and shows how to compose them into a page and pass data between them with props.

## Setup

From this directory, install the dependencies listed in `package.json`:

```bash
npm install
```

## Start the development server

Start Parcel using the script defined in `package.json`:

```bash
npm run start
```

Open the local URL printed by Parcel in your browser. Stop the development server with `Ctrl+C`.

## Build for production

Create an optimized production bundle in the `dist` directory:

```bash
npm run build
```

## Components in this app

A React component is a function that returns JSX describing part of the UI. Component names start with a capital letter so React can distinguish them from built-in HTML tags.

- `Header` receives `number1` and `number2` as props and displays both values and their sum.
- `Footer` returns the footer content. It uses an arrow function instead of a function declaration.
- `Main` creates the values `10` and `20`, then composes the page by rendering `Header` and `Footer`.

`Main` passes its values to `Header` as props:

```jsx
<Header number1={number1} number2={number2} />
```

`Header` receives those props through parameter destructuring:

```jsx
function Header({ number1, number2 }) {
  return <p>sum: {number1 + number2}</p>;
}
```

This keeps the data in `Main` while allowing `Header` to use it to render its UI. The `<Header />`, `<Footer />`, and `<Main />` tags are uses of React components, rather than HTML elements.

## How it works

1. `index.html` provides the `#root` element and loads `App.js` as a JavaScript module.
2. `App.js` defines the `Header`, `Footer`, and `Main` function components.
3. `Main` renders `Header` with props and renders `Footer`; React composes their returned JSX into the page.
4. ReactDOM creates a root at `#root` and renders `<Main />`.
