# xGlob

[![Documentation](https://img.shields.io/badge/Documentation-orange?logo=typescript&logoColor=f5f5f5)](https://remotex-labs.github.io/xGlob/)
[![npm version](https://img.shields.io/npm/v/@remotex-labs/xglob.svg)](https://www.npmjs.com/package/@remotex-labs/xglob)
[![downloads](https://img.shields.io/npm/dm/@remotex-labs/xglob?label=npm%20downloads)](https://www.npmjs.com/package/@remotex-labs/xglob)
[![License: MPL 2.0](https://img.shields.io/badge/License-MPL_2.0-brightgreen.svg)](https://opensource.org/licenses/MPL-2.0)
[![Test CI](https://github.com/remotex-labs/xGlob/actions/workflows/ci.yml/badge.svg)](https://github.com/remotex-labs/xGlob/actions/workflows/ci.yml)
[![Discord](https://img.shields.io/discord/1364348850696884234?logo=Discord&label=Discord)](https://discord.gg/BnEUkXJC)
[![Ask DeepWiki](https://img.shields.io/badge/Ask-DeepWiki-blue)](https://deepwiki.com/remotex-labs/xGlob)

Fast glob matching for any JavaScript engine.

xGlob compiles glob patterns into anchored regular expressions and matches paths against include and exclude sets. The
matcher imports nothing, so it runs in a browser, Deno, Bun, Node.js, or a remote runner; on Node.js it can also walk a
folder for the files the patterns select.

## Key Features

- **Fast**: a whole set of patterns compiles once into one regular expression, so a match is a single regex test.
  Compiling is about 4 times faster than picomatch, and matching about 25% faster.
- **Full syntax**: `*`, `?`, `**`, character classes, braces, and the extglobs `@()`, `?()`, `*()`, `+()`, and `!()`.
- **Dotfile rules**: wildcards skip names that start with a dot unless the pattern spells the dot out.
- **Any engine**: no dependencies and no Node.js imports in the main entry; the file walk lives in `@remotex-labs/xglob/node`.
- **Checked**: tested against picomatch and minimatch on more than 750,000 pattern and path pairs, with bash deciding where
  they disagree.

## Installation

```bash
npm install @remotex-labs/xglob
```

## Usage

```ts
import { createMatcher, globToRegExp } from '@remotex-labs/xglob';

globToRegExp('src/**/*.ts').test('src/models/user.ts'); // true

const isSource = createMatcher([ 'src/**/*.ts', '!**/*.spec.ts' ]);
isSource('src/app.ts');      // true
isSource('src/app.spec.ts'); // false
```

On Node.js, find the files on disk:

```ts
import { collectFiles } from '@remotex-labs/xglob/node';

collectFiles(process.cwd(), [ 'src/**/*.ts', '!**/*.spec.ts' ]);
// [ 'src/index.ts', 'src/models/user.ts' ]
```

## Documentation

Full guides and the API reference live at **[remotex-labs.github.io/xGlob](https://remotex-labs.github.io/xGlob/)**:

- [Getting Started](https://remotex-labs.github.io/xGlob/guide)
- [Release Notes](https://remotex-labs.github.io/xGlob/release)
- [Pattern Syntax](https://remotex-labs.github.io/xGlob/patterns)
- [API](https://remotex-labs.github.io/xGlob/api)

## Contributing

Contributions are welcome!\
Please see our [Contributing Guide](CONTRIBUTING.md) for details.

## Links

[Documentation](https://remotex-labs.github.io/xGlob/), [GitHub Repository](https://github.com/remotex-labs/xGlob),
[Issue Tracker](https://github.com/remotex-labs/xGlob/issues), [npm Package](https://www.npmjs.com/package/@remotex-labs/xglob)

## License

This project is licensed under the Mozilla Public License 2.0 - see the [LICENSE](LICENSE) file for details.
