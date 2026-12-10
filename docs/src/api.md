# API

```ts
import { createMatcher, globToRegExp, isGlob, matcher, toPosix } from '@remotex-labs/xglob';
import type { GlobOptionsInterface, GlobFlagsType, RegexFlagType } from '@remotex-labs/xglob';

// Node.js only: the same exports, plus the file walk
import { collectFiles } from '@remotex-labs/xglob/node';
```

| Entry | Runs on | Exports |
| --- | --- | --- |
| `@remotex-labs/xglob` | any engine: browsers, Deno, Bun, Node.js, remote runners | everything but `collectFiles` |
| `@remotex-labs/xglob/node` | Node.js 22 or later | everything, with `collectFiles` |

## globToRegExp

```ts
globToRegExp(glob: string, options?: GlobOptionsInterface): RegExp
```

Compiles one pattern into a regular expression anchored with `^` and `$`. See [Pattern Syntax](patterns).

```ts
globToRegExp('**/*.{ts,js}').test('src/app.ts'); // true
```

## createMatcher

```ts
createMatcher(globs: Array<string>, options?: GlobOptionsInterface): (path: string) => boolean
```

Compiles a set of patterns once and returns a test. A leading `!` makes a pattern an exclusion; `!!` makes it an
inclusion again, and `!(` stays the extglob negation. A path matches when an inclusion matches it and no exclusion
does. Without inclusions, every path that no exclusion matches is accepted. The inclusions become one regular
expression and the exclusions another, so a path costs at most two regex tests however many patterns the set holds.

```ts
const isSource = createMatcher([ '**/*.ts', '!**/*.spec.ts' ]);
```

## collectFiles

```ts
collectFiles(base: string, globs: Array<string>, options?: GlobOptionsInterface): Array<string>
```

Node.js only, from `@remotex-labs/xglob/node`. Walks `base` and returns the files that the
[`createMatcher`](#creatematcher) set selects, relative to `base`, with `/` separators, in the order the walk reaches them.

- A name that starts with `.` is skipped before it is tested, which prunes folders such as `.git`, unless `dot` is
  set or a pattern names a dot, as `.github/**` or `**/.cache/*` do.
- A folder that cannot be read is skipped.
- Links are not followed, so a link cycle cannot loop.
- The walk is iterative, so a deep tree cannot overflow the stack.

## matcher

```ts
matcher(patterns: Array<string | RegExp>): (path: string) => boolean
```

Returns a test that accepts a path when any of the patterns matches it:

| Pattern | Matches |
| --- | --- |
| A regular expression | The paths it tests true on. |
| A glob | The paths [`globToRegExp`](#globtoregexp) matches. |
| Any other string | That path, or anything inside it when it names a folder. |

A leading `./` is ignored, so `./src` and `src` are the same. The globs and paths become one regular expression, so a
path costs one regex test, plus one for each regular expression given.

## toPosix

```ts
toPosix(path: string): string
```

Turns `\` separators into `/` and collapses repeated slashes, the form every pattern is matched against.

```ts
toPosix('src\\models\\user.ts'); // 'src/models/user.ts'
```

## isGlob

```ts
isGlob(value: string): boolean
```

Tells whether a string uses glob syntax: `*`, `?`, `[ ]`, `{ }`, or an extglob such as `@(`.

```ts
isGlob('src/**/*.ts'); // true
isGlob('src/index.ts'); // false
```

## GlobOptionsInterface

| Option | Default | Description |
| --- | --- | --- |
| `flags` | none | Regular expression flags: `i`, `u`, `s`, or a combination such as `'iu'`. |
| `dot` | `false` | Lets wildcards match dotfiles and `**` descend into dot folders. |

## See also

- [Getting Started](guide)
- [Pattern Syntax](patterns)
