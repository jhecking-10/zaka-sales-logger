# Sales logger tailor-made for the Zaka team
### Developer notes:
The following transpiles code for older browsers.
Compile with `npx babel index.js --out-file index.compiled.js`
```.babelrc
{
  "presets": [["@babel/preset-env", { "targets": { "ie": "11" } }]]
}
```
