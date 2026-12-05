# React app with npm imports and Parcel

This example uses Parcel to run a React app whose React and ReactDOM dependencies are installed through npm and imported in `App.js`. Unlike the previous CDN-based setup, `index.html` does not load React with external script tags.

## Setup

From this directory, initialize npm and install the required packages:

```bash
npm init
npm install parcel react react-dom
```

The dependencies are recorded in `package.json`. If the project is already set up and its dependencies are installed, skip this step.

## Run the app

Start Parcel with `index.html` as the entry point:

```bash
npx parcel index.html
```

Open the local URL printed by Parcel in your browser. Stop the development server with `Ctrl+C`.

## How it works

1. `index.html` provides the `#root` element and loads `App.js` as a JavaScript module.
2. `App.js` imports `React` from `react` and `ReactDOM` from `react-dom/client`.
3. Parcel resolves these npm imports and bundles the app for the browser.
4. The app creates a React root at `#root` and renders the UI there.

React and ReactDOM come from the project dependencies rather than CDN scripts, so the app does not rely on browser-global `React` or `ReactDOM` variables.
