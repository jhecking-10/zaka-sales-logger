The following tells Babel to transpile code for older browsers (boot.dev)
```.babelrc
{
  "presets": [["@babel/preset-env", { "targets": { "ie": "11" } }]]
}
```
Compile with `npx babel index.js --out-file index.compiled.js`
