# React app setup with Parcel and CDN scripts

This example runs a small React app using Parcel as the development server and loads React from CDN scripts in `index.html`. React is not installed as an npm package and is not imported in `App.js`.

## Setup

From this directory, initialize npm and install Parcel:

```bash
npm init
npm install parcel
```

`npm init` creates `package.json`. Parcel is the only dependency installed by npm for this example.

## Run the app

Start Parcel with `index.html` as the entry point:

```bash
npx parcel index.html
```

Open the local URL printed by Parcel in your browser. Stop the development server with `Ctrl+C`.

## How it works

1. `index.html` loads the React and ReactDOM 18 development builds from unpkg CDN URLs.
2. The same HTML file then loads `App.js`.
3. The CDN scripts expose `React` and `ReactDOM` as browser globals. `App.js` uses those globals to create and render the UI into the `#root` element.
4. Parcel serves the HTML entry point and processes the app, but it does not provide or install React. A network connection is needed for the CDN scripts to load.

Because React is supplied by the CDN, this example does not use npm imports such as `import React from "react"` and `package.json` does not list `react` or `react-dom` as dependencies.
