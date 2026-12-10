# Getting Started

xGlob compiles glob patterns into regular expressions and tests paths against them. The matcher imports nothing, so it
runs on any JavaScript engine: a browser, Deno, Bun, Node.js, or a remote runner. On Node.js, it can also walk a folder for
the files the patterns select. It is the glob engine of [xJet](https://remotex-labs.github.io/xJet/) and
[xJet-coverage](https://remotex-labs.github.io/xJet-coverage/).

## Install

::: code-group

```bash [npm]
npm install @remotex-labs/xglob
```

```bash [pnpm]
pnpm add @remotex-labs/xglob
```

:::

It has no dependencies. The main entry runs on any engine that supports ES2022; the file walk needs Node.js 22 or later.

## Match one pattern

```ts
import { globToRegExp } from '@remotex-labs/xglob';

const ts = globToRegExp('src/**/*.ts');

ts.test('src/index.ts');         // true
ts.test('src/models/user.ts');   // true
ts.test('test/index.ts');        // false
```

Paths are matched whole and with `/` separators. Turn a Windows path into that form with [`toPosix`](api#toposix) first.

## Match a set with exclusions

```ts
import { createMatcher } from '@remotex-labs/xglob';

const isSource = createMatcher([ 'src/**/*.ts', '!**/*.spec.ts' ]);

isSource('src/app.ts');       // true
isSource('src/app.spec.ts');  // false, excluded
isSource('src/app.js');       // false, not included
```

A path matches when at least one pattern includes it and none excludes it. A set of only exclusions matches every
path it does not exclude.

## Find files on Node.js

The file walk reads the disk, so it comes from its own entry, `@remotex-labs/xglob/node`, which also exports everything
the main entry does:

```ts
import { collectFiles } from '@remotex-labs/xglob/node';

collectFiles(process.cwd(), [ 'src/**/*.ts', '!**/*.spec.ts' ]);
// [ 'src/index.ts', 'src/models/user.ts' ]
```

The paths come back relative to the folder, with `/` separators. Folders whose name starts with a dot, such as `.git`,
are skipped without being read, unless a pattern names a dot or `dot` is set.

## Globs, paths, and regular expressions together

`matcher` takes a mix of globs, plain paths, and regular expressions, which suits settings that users write by hand:

```ts
import { matcher } from '@remotex-labs/xglob';

const ignored = matcher([ 'dist', '**/*.snap', /(^|\/)node_modules\// ]);

ignored('dist/index.js');          // true, inside the dist folder
ignored('src/__snapshots__/a.snap'); // true
ignored('node_modules/x/index.js');  // true
ignored('src/index.ts');           // false
```

## See also

- [Pattern Syntax](patterns)
- [API](api)
