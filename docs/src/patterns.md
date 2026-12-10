# Pattern Syntax

Every pattern compiles to one regular expression anchored with `^` and `$`, so it matches a whole path, never part
of one.

## Wildcards

| Pattern | Matches |
| --- | --- |
| `*` | Any run of characters inside one segment, never crossing a `/`. |
| `?` | Exactly one character inside a segment. |
| `**` | Any number of segments, none included, as a whole segment such as `src/**/*.ts`. |
| `\` | Escapes the next character, so `\*.js` matches the literal name `*.js`. |

```text
src/*.ts        src/a.ts                  (not: src/a/b.ts)
src/**/*.ts     src/a.ts, src/a/b.ts
file?.ts        file1.ts, fileA.ts        (not: file10.ts)
```

## Character classes

| Pattern | Matches |
| --- | --- |
| `[abc]` | One of the listed characters. |
| `[a-z]`, `[a-zA-Z0-9]` | One character in the ranges. |
| `[!abc]`, `[^abc]` | One character that is not listed. |

A class always matches exactly one character. To allow a run, follow it with `*`: `[ab]*c` matches any run before
`c`. To require every character of the run to match, repeat it with an extglob: `+([ab])c`.

## Braces

| Pattern | Matches |
| --- | --- |
| `{a,b}` | Either alternative. |
| `{a,{b,c}}` | Nested alternatives. |
| `{abc}` | The literal text `{abc}`, since it has no comma. |

```text
*.{ts,js}       x.ts, x.js
```

## Extglobs

| Pattern | Matches |
| --- | --- |
| `@(a\|b)` | Exactly one of the alternatives. |
| `?(a\|b)` | None or one of them. |
| `*(a\|b)` | Any number of them. |
| `+(a\|b)` | One or more of them. |
| `!(a\|b)` | Anything inside the segment that is none of them. |

```text
@(a|b)                a, b
+(ab)                 ab, abab            (not: the empty name)
!(a).js               ab.js, x.js         (not: a.js)
!(*.spec).ts          app.ts, index.ts    (not: app.spec.ts)
!(*.spec|*.test).ts   app.ts              (not: app.spec.ts, app.test.ts)
```

`!( ... )` stays inside one segment, and holds when it ends its segment or is followed by a literal tail such as
`.ts`. It is not a negation of the whole pattern: a leading `!` without `(` is a literal `!` to `globToRegExp`,
and an exclusion to [`createMatcher`](api#creatematcher).

::: tip 🎯 Every file except the specs
`**/!(*.spec).{ts,js}` matches every `.ts` or `.js` file whose name does not end in `.spec`, and `**/!(*.spec.ts)`
matches every file except those ending in `.spec.ts`.
:::

## Dotfiles

At the start of a segment, `*`, `?`, `[ ... ]`, `**`, and `!( ... )` do not match a name that starts with `.`, unless
the pattern spells the dot out, as a literal `.` or in a class that lists it, such as `[.]`. So `*` matches `env` but not
`.env`, and `[.]env` matches `.env`.

| Pattern | Matches |
| --- | --- |
| `*` | Every name except dotfiles. |
| `.*` | Only dotfiles, such as `.env`. |
| `{.,}*` | Every name, dotfiles included. |

Set `dot: true` to lift the guard for the whole pattern: plain wildcards then match dotfiles, and `**` descends into
dot folders, so `**/*` matches `.git/config`.

## Differences from bash

xGlob follows bash's extglob rules, and agrees with picomatch and minimatch wherever those two agree. Where the
implementations differ, xGlob chooses one reading on purpose:

| Pattern | xGlob | bash | Why |
| --- | --- | --- | --- |
| `!(a)*` against `a` | no match | match | `!( ... )` is tested against the rest of its segment, as minimatch does. |
| `[.]env` against `.env` | match | no match in a file name | A class that lists the dot spells it out, as picomatch and minimatch read it; POSIX leaves this case open. |

So in xGlob, `!(a)*` means "a name that does not start with `a`". bash lets `!(a)` match the empty string, so there
`!(a)*` matches every name.

The test suite checks every pattern of each feature against a shared set of paths, using the answers that picomatch and
minimatch agree on, and bash 5 for the extglobs they disagree on.

## Flags

`flags` passes regular expression flags through: `i` for case-insensitive matching, `u` for Unicode mode, and `s` for
dot-all mode.

```ts
globToRegExp('src/*.ts', { flags: 'i' }).test('SRC/APP.TS'); // true
```

## See also

- [Getting Started](guide)
- [API](api)
