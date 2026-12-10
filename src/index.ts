/**
 * The main entry of xGlob, which compiles glob patterns and matches paths on any JavaScript engine.
 *
 * @remarks
 * Nothing that this entry reaches imports a Node.js module or another package,
 * so it runs in a browser, Deno, Bun, Node.js, or a remote runner.
 * Every pattern compiles once into an anchored regular expression,
 * and a set of patterns compiles into one, so matching a path costs a single regex test.
 *
 * Paths are matched whole, relative, and with `/` separators.
 * Convert a Windows path with {@link toPosix} first.
 * To walk a folder for the files that the patterns select, import `collectFiles` from `@remotex-labs/xglob/node`.
 *
 * @example
 * ```ts
 * import { createMatcher, globToRegExp } from '@remotex-labs/xglob';
 *
 * globToRegExp('src/*.ts').test('src/app.ts');                      // true
 * createMatcher([ 'src/*.ts', '!src/*.spec.ts' ])('src/a.spec.ts'); // false
 * ```
 *
 * @packageDocumentation
 * @since 1.0.0
 */

/**
 * Export interfaces
 */

export type * from '@components/interfaces/glob-component.interface';

/**
 * Export components
 */

export { createMatcher, globToRegExp, isGlob, matcher, toPosix } from '@components/glob.component';
