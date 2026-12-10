/**
 * Imports
 */

import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { collectFiles } from '@components/files.component';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';

/**
 * Tests
 */

describe('collectFiles', () => {
    let root: string;
    const files = [ 'readme.md', 'src/index.ts', 'src/index.spec.ts', '.git/config' ];

    beforeEach(() => {
        root = mkdtempSync(join(tmpdir(), 'xjet-glob-'));
        for (const file of files) {
            mkdirSync(join(root, file, '..'), { recursive: true });
            writeFileSync(join(root, file), '');
        }
    });

    afterEach(() => {
        rmSync(root, { recursive: true, force: true });
    });

    test('should collect the matched files as paths relative to the base', () => {
        expect(collectFiles(root, [ '**/*.ts', '!**/*.spec.ts' ])).toEqual([ 'src/index.ts' ]);
    });

    test('should collect every file outside the dot directories for a catch-all glob', () => {
        expect(collectFiles(root, [ '**/*' ]).sort()).toEqual([ 'readme.md', 'src/index.spec.ts', 'src/index.ts' ]);
    });

    test('should return nothing for a base it cannot read', () => {
        expect(collectFiles(join(root, 'missing'), [ '**/*' ])).toEqual([]);
    });

    test('should prune a dot directory unless a pattern spells the dot', () => {
        expect(collectFiles(root, [ '**/config' ])).toEqual([]);
        expect(collectFiles(root, [ '.git/*' ])).toEqual([ '.git/config' ]);
    });

    test('should walk a dot directory a pattern names further down', () => {
        expect(collectFiles(root, [ '**/.git/*' ])).toEqual([ '.git/config' ]);
    });

    test('should descend into a dot directory when dot is set', () => {
        expect(collectFiles(root, [ '**/config' ], { dot: true })).toEqual([ '.git/config' ]);
    });
});
