/**
 * Type-only imports erased during TypeScript compilation.
 */

import type { Dirent } from 'node:fs';
import type { GlobOptionsInterface } from '@components/interfaces/glob-component.interface';

/**
 * Imports
 */

import { readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { Char } from '@constants/char.constant';
import { at, createMatcher } from '@components/glob.component';

/**
 * Walks a directory tree and collects every file the globs match.
 *
 * @param base - The directory the walk starts from and the patterns are matched against
 * @param globs - The glob patterns to match, where a leading `!` marks an exclusion
 * @param options - Compilation options applied to every compiled pattern
 * @returns The matched files as paths relative to `base`, with forward slashes, in the order the walk reaches them
 *
 * @remarks
 * The base is resolved once, and every path below it is built by appending a name to its directory's path.
 * A file therefore costs one string and one {@link createMatcher} test rather than a resolve of its own.
 * The walk is iterative, so a deep tree cannot overflow the stack,
 * and a directory that cannot be read is skipped rather than thrown from.
 * Unless `dot` is set, a name beginning with `.` is skipped before it is tested, which prunes whole trees such as `.git`.
 * A pattern that spells a leading dot, as `.github/**` or `**\/.cache/*` does, disarms this and lets the walk descend.
 * Symbolic links are not followed, since a link never reports itself as a directory, which is what keeps a link cycle
 * from being walked.
 *
 * @example
 * ```ts
 * collectFiles(cwd(), [ 'src/**\/*.ts', '!**\/*.spec.ts' ]);
 * // [ 'src/index.ts', 'src/models/files.model.ts' ]
 * ```
 *
 * @see createMatcher
 * @see GlobOptionsInterface
 *
 * @since 1.0.0
 */

export function collectFiles(base: string, globs: Array<string>, options: GlobOptionsInterface = {}): Array<string> {
    const root = resolve(base);
    const matcher = createMatcher(globs, options);
    const dotted = options.dot || globs.some(glob => at(glob, 0) === Char.Dot || glob.includes('/.'));

    const files: Array<string> = [];
    const stack: Array<string> = [ '' ];

    while (stack.length > 0) {
        const directory = stack.pop()!;

        let entries: Array<Dirent>;
        try {
            entries = readdirSync(directory ? join(root, directory) : root, { withFileTypes: true });
        } catch {
            continue;
        }

        for (const entry of entries) {
            if (!dotted && at(entry.name, 0) === Char.Dot) continue;
            const path = directory ? `${ directory }/${ entry.name }` : entry.name;

            if (entry.isDirectory()) stack.push(path);
            else if (matcher(path)) files.push(path);
        }
    }

    return files;
}
