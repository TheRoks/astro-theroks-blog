---
title: "TypeScript 7.1 Upgrade Guide: What Changed and What to Test"
description: "See what TypeScript 7.1 changes and test the native compiler alongside your current version. Check ESLint, framework tooling, and ES2026 support."
publishDate: 2026-12-19
draft: false
category: Developer Experience
tags: ["TypeScript"]
---

A project can run `tsc` on TypeScript 7 and still need TypeScript 6 to lint the same files. TypeScript 7.0 shipped the native compiler before its programmatic API was ready. The 7.1 release gives tools such as linters, framework checkers, and code generators an API they can migrate to. Your upgrade depends on whether the versions you use have made that move. [TypeScript 7.0 announcement](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/) · [TypeScript 7.1 release notes](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1/)

Run 7.1 alongside your current compiler to see what changes in the diagnostics. Then run the tools that depend on TypeScript and check that they still cover the same files.

## Test TypeScript 7.1 alongside TypeScript 6

From the package that owns `tsconfig.json`, generate any types your normal check needs. Then run the installed compiler and 7.1.2 against that config. These commands use pnpm.

```bash
pnpm exec tsc --noEmit --project tsconfig.json
pnpm --package=typescript@7.1.2 dlx tsc --noEmit --project tsconfig.json
```

The second command leaves your dependencies in place. If you see new errors, check the release notes for changes to DOM types and distributive conditional types. If your project emits declarations or uses project references, run its normal build in an upgrade branch too. [TypeScript 7.1 behavioral changes](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1/#notable-behavioral-changes)

## Fix TS5090 in tsconfig.json

```text
error TS5090: Non-relative paths are not allowed. Did you forget a leading './'?
```

If `paths` maps `@app/*` to `src/*` and the config has no `baseUrl`, make the target relative to `tsconfig.json`.

```diff
- "@app/*": ["src/*"]
+ "@app/*": ["./src/*"]
```

Both TypeScript 6.0.3 and 7.1.2 reported `TS5090` in a minimal project. After the change, both resolved `@app/value` to `src/value.ts`. Rerun both checks after changing the mapping. [TypeScript paths documentation](https://www.typescriptlang.org/tsconfig/paths.html)

## Verify ESLint and framework compatibility

Run `pnpm why typescript` to see which tools depend on it. Check the supported TypeScript range for the versions of your linter, framework checker, and code generators. Run the same build and type-aware lint commands you use in CI. For example, a standalone `tsc` run checks TypeScript files, while a framework checker may also check scripts embedded in component files. [typescript-eslint dependency support](https://typescript-eslint.io/users/dependency-versions/)

Tools that call the compiler directly need to adapt to the new API, which has entry points such as `typescript/sync` and `typescript/async`. If you try a content mapper for embedded TypeScript, enable it in the CLI with `--runExternalCode` and check that a deliberate type error points to the original file and line in both CI and the editor. [TypeScript 7.1 API](https://devblogs.microsoft.com/typescript/announcing-typescript-7-1/) · [Content mapper documentation](https://www.typescriptlang.org/docs/handbook/content-mappers/introduction.html)

## Type CSS imports with import attributes

For an app that loads stylesheets as `CSSStyleSheet` objects, add the following to a global `assets.d.ts` file included by the project. This example uses `module: "preserve"` and the DOM library.

```ts
declare module "*.css" with { type: "css" } {
  const sheet: CSSStyleSheet;
  export default sheet;
}
```

```ts
import sheet from "./theme.css" with { type: "css" };

document.adoptedStyleSheets = [sheet];
```

In a test with only that declaration, removing the attribute produced `TS2307`. A broader `*.css` declaration can still match the bare import. Verify stylesheet loading in your browser or bundler. [Import attributes in ambient modules](https://github.com/microsoft/TypeScript/pull/63931)

## Check ES2026 support in Node.js and browsers

The `es2026` library gives TypeScript types for methods such as `Map.prototype.getOrInsertComputed`. To check one in Node.js, run this with the version you deploy, for example inside your production container image. [ES2026 library declarations](https://github.com/microsoft/TypeScript/pull/64096)

```bash
node -p 'typeof Map.prototype.getOrInsertComputed'
```

In a browser, run `typeof Map.prototype.getOrInsertComputed` in DevTools. If it returns `"function"`, the method is available in that runtime. If it returns `"undefined"`, the method is missing. To check several browser versions without opening each one, compare your minimum supported versions with the [MDN compatibility table](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map/getOrInsertComputed#browser_compatibility).

Switch to 7.1 once your build, lint rules, and editor still catch the errors you rely on. If faster checks are part of the reason to upgrade, time the compiler step and the full CI job separately.
