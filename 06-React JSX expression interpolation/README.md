# React app with JSX expression interpolation

This example builds on the previous JSX app by embedding JavaScript expressions in JSX. It uses Parcel to serve and build the app, and imports ReactDOM from the installed npm dependencies.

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

The Parcel scripts, dependencies, and HTML entry point follow the same setup as the previous app. The main change is in `App.js`: JSX expressions now insert JavaScript values and calculations into the rendered UI.

Curly braces mark a JavaScript expression inside JSX. This app declares `number1` as `10` and `number2` as `20`, then displays their values and sum:

```jsx
<b>The value of number1 is: {number1}</b>
<b>The value of number2 is: {number2}</b>
<b>The sum of number1 and number2 is: {number1 + number2}</b>
```

The values and calculation are evaluated by JavaScript, so the displayed sum is `30`. The app also stores JSX elements in the `header` and `footer` variables, then inserts those elements into the main JSX using `{header}` and `{footer}`.

## How it works

1. `index.html` provides the `#root` element and loads `App.js` as a JavaScript module.
2. `App.js` defines JavaScript values, describes the UI with JSX, and imports ReactDOM from `react-dom/client`.
3. Parcel processes the JSX and serves the app during development or bundles it for production.
4. ReactDOM creates a root at `#root` and renders the main JSX element, including the interpolated values and nested JSX variables.
