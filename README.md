# CreateJS version 1.0.4

This project compiles the combined bundles EaselJS, SoundJS, TweenJS, and PreloadJS for CDN distribution.
It creates two library files:

- `dist/createjs.js`: combined libraries unmangled for debugging.
- `dist/createjs.min.js`: combined libraries mangled and compressed for production.

## Usage

Review the `package.json` file for dependencies. The 4 libraries are expected to be in the parent
directory of this project (e.g. `../EaselJS/`). It is expected the libraries are built and tested at the new version.
Also review the configuration in `rollup.config.mjs`.

Install dependencies prior to compiling builds:

```bash
npm install
```

Run the build:

```bash
npm run build
```

The built files are in the `./dist` folder.

## Notes

The final distribution is built with [Rollup](https://rollupjs.org/). Install rollup as a global CLI tool `npm install --global rollup`

Via the rollup configuration, [Terser](https://terser.org/docs/options/) is used to mangle and compress the final package. Check the `rolloup.config.mjs` configuration for Terser options.
