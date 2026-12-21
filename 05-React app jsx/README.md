# React app with JSX and Parcel

This example builds on the previous app by writing the React UI with JSX instead of calling `React.createElement()` for every element. It uses Parcel to serve and build the app, and imports ReactDOM from the installed npm dependencies.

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

## What changed from the previous app?

The `start` and `build` scripts, dependencies, and HTML entry point follow the same setup as the previous app. The main change is how the UI is expressed in `App.js`.

The previous app created elements using nested `React.createElement()` calls. This app writes the same kind of element tree using JSX, which looks similar to HTML:

```jsx
var element = (
  <div id="main">
    <div id="header">
      <h1>React App</h1>
      <p>JSX allows HTML-like syntax in JavaScript.</p>
    </div>
    <div id="footer">
      <h1>Footer</h1>
    </div>
  </div>
);
```

JSX is JavaScript syntax that browsers do not execute directly. Parcel processes the JSX during the build. `App.js` then passes the resulting element to `root.render(element)`, where the root is created with `ReactDOM.createRoot(document.getElementById('root'))`.

The JSX elements are wrapped in one parent `<div>` because the rendered expression needs a single root element.

## How it works

1. `index.html` provides the `#root` element and loads `App.js` as a JavaScript module.
2. `App.js` describes the UI with JSX and imports `ReactDOM` from `react-dom/client`.
3. Parcel processes the JSX and serves the app during development or bundles it for production.
4. ReactDOM creates a React root at `#root` and renders the UI.
