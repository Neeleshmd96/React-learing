# React app with npm scripts and Parcel

This example uses Parcel to run a React app. React and ReactDOM are installed as npm dependencies and imported in `App.js`. The Parcel commands are defined in `package.json`, so you can use short, consistent npm scripts instead of supplying the HTML entry point each time.

## Setup

Install the project dependencies from this directory:

```bash
npm install
```

This installs Parcel, React, and ReactDOM using the versions listed in `package.json`.

## Start the development server

Run the `start` script:

```bash
npm run start
```

Parcel serves `index.html` and prints a local URL to open in your browser. Stop the development server with `Ctrl+C`.

## Build for production

Run the `build` script:

```bash
npm run build
```

Parcel bundles the app for production and writes the output to the `dist` directory.

## Scripts added in this app

The previous app did not define any commands in `package.json`; you started Parcel directly with `npx parcel index.html`. This app adds two named scripts under the `scripts` section:

| Script | Command in `package.json` | What it does |
| --- | --- | --- |
| `start` | `parcel index.html` | Starts Parcel's development server using `index.html` as the entry point. Run it with `npm run start`. |
| `build` | `parcel build index.html` | Creates an optimized production bundle in `dist`. Run it with `npm run build`. |

The `start` script replaces the previous app's direct development command with a reusable project command. The `build` script is new and provides a separate command for producing a production bundle.

## `npm` scripts and `npx`

`npm` is the package manager. In this project, `npm run start` and `npm run build` ask npm to run the named commands defined in `package.json`. npm adds the project's local `node_modules/.bin` directory to the command path, so these scripts use the Parcel version installed for this project.

`npx` runs a package executable directly. For example:

```bash
npx parcel index.html
```

This invokes Parcel with `index.html` as its entry point. The `start` script does the same thing, but keeps the command in `package.json`, so you can run it by name without repeating the Parcel command or entry point. The `build` script runs `parcel build index.html` to create the production bundle.

## How it works

1. `index.html` provides the `#root` element and loads `App.js` as a JavaScript module.
2. `App.js` imports React and ReactDOM from the installed npm dependencies.
3. Parcel serves the app during development and bundles it for production.
