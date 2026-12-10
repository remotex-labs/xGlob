/**
 * The Node.js entry of xGlob, which adds the file walk to everything the main entry exports.
 *
 * @remarks
 * Import from `@remotex-labs/xglob/node` when the code runs on Node.js and needs the files on disk.
 * It reads folders through `node:fs`, so it does not run in a browser.
 * Code that only matches paths should import from `@remotex-labs/xglob`, which runs on any engine.
 *
 * Both entries export the same matchers, so moving an import from one entry to the other changes nothing else.
 *
 * @example
 * ```ts
 * import { collectFiles } from '@remotex-labs/xglob/node';
 *
 * collectFiles(process.cwd(), [ 'src/*.ts', '!src/*.spec.ts' ]); // [ 'src/index.ts', 'src/node.ts' ]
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

export { collectFiles } from '@components/files.component';
export { createMatcher, globToRegExp, isGlob, matcher, toPosix } from '@components/glob.component';
