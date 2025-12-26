import terser from "@rollup/plugin-terser";
import multi from "@rollup/plugin-multi-entry";

export default {
	input: [
		"license-header.js",
		"node_modules/preloadjs/lib/preloadjs.js",
		"node_modules/easeljs/lib/easeljs.js",
		"node_modules/soundjs/lib/soundjs.js",
		"node_modules/tweenjs/lib/tweenjs.js"
	],
	context: "this",
	output: [
		{
			file: './dist/createjs.js',
			format: 'cjs'
		},
		{
			file: "./dist/createjs.min.js",
			format: "iife",
			name: "version",
			plugins: [terser({ module: true, output: { comments: /@copyright/ }})]
		}
	],
	plugins: [multi()]
};
