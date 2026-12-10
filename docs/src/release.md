# Release Notes

The current line is `v1.0.x`. Each release of `@remotex-labs/xglob` in this line is listed below, newest first.

## v1.0.0

The first release. The glob engine that [xJet](https://remotex-labs.github.io/xJet/) and
[xBuild](https://remotex-labs.github.io/xBuild/) each carried a copy of moves into its own package, with no dependencies,
and a main entry that runs on any JavaScript engine.

```ts
import { createMatcher } from '@remotex-labs/xglob';

createMatcher([ 'src/**/*.ts', '!**/*.spec.ts' ])('src/app.ts'); // true
```

- **Added**: [`globToRegExp`](api#globtoregexp) - one pattern to one anchored regular expression, with
  [wildcards, classes, braces, extglobs](patterns), and the dotfile guard.
- **Added**: [`createMatcher`](api#creatematcher) - a set of patterns with `!` exclusions, compiled into one regular
  expression for the inclusions and one for the exclusions.
- **Added**: [`collectFiles`](api#collectfiles), from `@remotex-labs/xglob/node` - an iterative folder walk that prunes dot
  folders and never follows links.
- **Added**: [`matcher`](api#matcher), [`isGlob`](api#isglob), and [`toPosix`](api#toposix) - globs, plain paths, and
  regular expressions in one test.
- **Fixed**: A `*` followed by `!( ... )`, as in `*!(a).x`, now matches `a.x`; the dotfile guard was applied again after the `*`.
- **Fixed**: The [dotfile guard](patterns#dotfiles) applies only at the start of a name. The copy in xBuild also applied
  it after the first character, so `a*.ts` missed `a.ts`, `v*.*` missed `v.1`, and `?*` missed `x.y`.

## See also

- [Getting Started](guide)
- [API](api)
