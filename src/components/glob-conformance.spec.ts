/**
 * Imports
 */

import { globToRegExp } from '@components/glob.component';

/**
 * Tests
 */

// Each row: a pattern, the paths of PATHS it matches in order, and the paths left out because picomatch and minimatch disagree on them
// Every pattern is tested against every one of these paths
const PATHS = [
    'a', 'b', 'c', 'ab', 'abc', 'abd', 'abcd', 'bc', 'ba', 'aa', 'aaa', 'x', 'xyz', 'a.b', 'a.js', 'a.ts',
    'a.d.ts', 'a.spec.ts', 'b.js', 'index.ts', 'index.js', 'main.cjs', 'main.mjs', 'readme.md', 'A.TS', 'a-b',
    'a_b', 'a b', 'a1', 'a9', 'z', '1', '12', 'src/a.ts', 'src/b.js', 'src/a/b.ts', 'src/a/b/c.ts', 'src/index.ts',
    'src/a.spec.ts', 'src/a/b.spec.ts', 'lib/a.ts', 'lib/a/b.js', 'test/a.ts', 'a/b', 'a/b/c', 'a/b/c/d', 'a/x/b',
    'a/x/y/b', 'b/a', 'x/a/b', 'src/node_modules/a.js', 'node_modules/a/index.js', 'docs/a.md', 'src/a.d.ts', '.a',
    '.env', '.env.local', '.git/config', '.github/workflows/ci.yml', 'a/.b', 'a/.b/c', 'src/.cache/a.ts', '.a/b',
    'a.', 'a/.b.ts', 'x/.env', '*', '?', '[a]', '{a,b}', 'a(b)', 'a+b', 'a|b', 'a$b', 'a^b', '!a', '@a', 'a!',
    'a.b.c'
];

// Generated from the answers that picomatch and minimatch agree on, for every pattern against every path of PATHS
describe('globToRegExp conformance', () => {
    describe('literal patterns and separators', () => {
        test.each`
            glob | matches | skipped
            ${ 'a' } | ${ [ 'a' ] } | ${ [] }
            ${ 'ab' } | ${ [ 'ab' ] } | ${ [] }
            ${ 'a.b' } | ${ [ 'a.b' ] } | ${ [] }
            ${ 'a/b' } | ${ [ 'a/b' ] } | ${ [] }
            ${ 'src/a.ts' } | ${ [ 'src/a.ts' ] } | ${ [] }
            ${ 'a/b/c' } | ${ [ 'a/b/c' ] } | ${ [] }
            ${ 'a-b' } | ${ [ 'a-b' ] } | ${ [] }
            ${ 'a_b' } | ${ [ 'a_b' ] } | ${ [] }
            ${ 'a b' } | ${ [ 'a b' ] } | ${ [] }
            ${ 'readme.md' } | ${ [ 'readme.md' ] } | ${ [] }
            ${ 'A.TS' } | ${ [ 'A.TS' ] } | ${ [] }
        `('should match $glob against exactly its paths', ({ glob, matches, skipped }: any) => {
            const regex = globToRegExp(glob);

            expect(PATHS.filter(path => !(<Array<string>> skipped).includes(path) && regex.test(path))).toEqual(matches);
        });
    });

    describe('the * wildcard', () => {
        test.each`
            glob | matches | skipped
            ${ '*' } | ${ [
    'a', 'b', 'c', 'ab', 'abc', 'abd', 'abcd', 'bc', 'ba', 'aa', 'aaa', 'x', 'xyz', 'a.b', 'a.js', 'a.ts',
    'a.d.ts', 'a.spec.ts', 'b.js', 'index.ts', 'index.js', 'main.cjs', 'main.mjs', 'readme.md', 'A.TS', 'a-b',
    'a_b', 'a b', 'a1', 'a9', 'z', '1', '12', 'a.', '*', '?', '[a]', '{a,b}', 'a(b)', 'a+b', 'a|b', 'a$b', 'a^b',
    '!a', '@a', 'a!', 'a.b.c'
] } | ${ [] }
            ${ 'a*' } | ${ [
    'a', 'ab', 'abc', 'abd', 'abcd', 'aa', 'aaa', 'a.b', 'a.js', 'a.ts', 'a.d.ts', 'a.spec.ts', 'a-b', 'a_b',
    'a b', 'a1', 'a9', 'a.', 'a(b)', 'a+b', 'a|b', 'a$b', 'a^b', 'a!', 'a.b.c'
] } | ${ [] }
            ${ '*a' } | ${ [ 'a', 'ba', 'aa', 'aaa', '!a', '@a' ] } | ${ [] }
            ${ '*b*' } | ${ [
    'b', 'ab', 'abc', 'abd', 'abcd', 'bc', 'ba', 'a.b', 'b.js', 'a-b', 'a_b', 'a b', '{a,b}', 'a(b)', 'a+b', 'a|b',
    'a$b', 'a^b', 'a.b.c'
] } | ${ [] }
            ${ 'a*c' } | ${ [ 'abc', 'a.b.c' ] } | ${ [] }
            ${ '*.ts' } | ${ [ 'a.ts', 'a.d.ts', 'a.spec.ts', 'index.ts' ] } | ${ [] }
            ${ '*.js' } | ${ [ 'a.js', 'b.js', 'index.js' ] } | ${ [] }
            ${ '*.*' } | ${ [
    'a.b', 'a.js', 'a.ts', 'a.d.ts', 'a.spec.ts', 'b.js', 'index.ts', 'index.js', 'main.cjs', 'main.mjs',
    'readme.md', 'A.TS', 'a.b.c'
] } | ${ [ 'a.' ] }
            ${ 'a.*' } | ${ [ 'a.b', 'a.js', 'a.ts', 'a.d.ts', 'a.spec.ts', 'a.', 'a.b.c' ] } | ${ [] }
            ${ '*/*' } | ${ [
    'src/a.ts', 'src/b.js', 'src/index.ts', 'src/a.spec.ts', 'lib/a.ts', 'test/a.ts', 'a/b', 'b/a', 'docs/a.md',
    'src/a.d.ts'
] } | ${ [] }
            ${ 'src/*' } | ${ [ 'src/a.ts', 'src/b.js', 'src/index.ts', 'src/a.spec.ts', 'src/a.d.ts' ] } | ${ [] }
            ${ 'src/*.ts' } | ${ [ 'src/a.ts', 'src/index.ts', 'src/a.spec.ts', 'src/a.d.ts' ] } | ${ [] }
            ${ '*/b' } | ${ [ 'a/b' ] } | ${ [] }
            ${ 'a/*/c' } | ${ [ 'a/b/c' ] } | ${ [] }
            ${ '*/*/*' } | ${ [
    'src/a/b.ts', 'src/a/b.spec.ts', 'lib/a/b.js', 'a/b/c', 'a/x/b', 'x/a/b', 'src/node_modules/a.js',
    'node_modules/a/index.js'
] } | ${ [] }
            ${ '**.ts' } | ${ [ 'a.ts', 'a.d.ts', 'a.spec.ts', 'index.ts' ] } | ${ [
    'src/a.ts', 'src/a/b.ts', 'src/a/b/c.ts', 'src/index.ts', 'src/a.spec.ts', 'src/a/b.spec.ts', 'lib/a.ts',
    'test/a.ts', 'src/a.d.ts'
] }
            ${ 'a**' } | ${ [
    'a', 'ab', 'abc', 'abd', 'abcd', 'aa', 'aaa', 'a.b', 'a.js', 'a.ts', 'a.d.ts', 'a.spec.ts', 'a-b', 'a_b',
    'a b', 'a1', 'a9', 'a.', 'a(b)', 'a+b', 'a|b', 'a$b', 'a^b', 'a!', 'a.b.c'
] } | ${ [] }
            ${ '*****' } | ${ [
    'a', 'b', 'c', 'ab', 'abc', 'abd', 'abcd', 'bc', 'ba', 'aa', 'aaa', 'x', 'xyz', 'a.b', 'a.js', 'a.ts',
    'a.d.ts', 'a.spec.ts', 'b.js', 'index.ts', 'index.js', 'main.cjs', 'main.mjs', 'readme.md', 'A.TS', 'a-b',
    'a_b', 'a b', 'a1', 'a9', 'z', '1', '12', 'a.', '*', '?', '[a]', '{a,b}', 'a(b)', 'a+b', 'a|b', 'a$b', 'a^b',
    '!a', '@a', 'a!', 'a.b.c'
] } | ${ [] }
        `('should match $glob against exactly its paths', ({ glob, matches, skipped }: any) => {
            const regex = globToRegExp(glob);

            expect(PATHS.filter(path => !(<Array<string>> skipped).includes(path) && regex.test(path))).toEqual(matches);
        });
    });

    describe('the ? wildcard', () => {
        test.each`
            glob | matches | skipped
            ${ '?' } | ${ [ 'a', 'b', 'c', 'x', 'z', '1', '*', '?' ] } | ${ [] }
            ${ '??' } | ${ [ 'ab', 'bc', 'ba', 'aa', 'a1', 'a9', '12', 'a.', '!a', '@a', 'a!' ] } | ${ [] }
            ${ '???' } | ${ [ 'abc', 'abd', 'aaa', 'xyz', 'a.b', 'a-b', 'a_b', 'a b', '[a]', 'a+b', 'a|b', 'a$b', 'a^b' ] } | ${ [] }
            ${ 'a?' } | ${ [ 'ab', 'aa', 'a1', 'a9', 'a.', 'a!' ] } | ${ [] }
            ${ '?b' } | ${ [ 'ab' ] } | ${ [] }
            ${ 'a?c' } | ${ [ 'abc' ] } | ${ [] }
            ${ '?.ts' } | ${ [ 'a.ts' ] } | ${ [] }
            ${ 'a/?' } | ${ [ 'a/b' ] } | ${ [] }
            ${ '?/b' } | ${ [ 'a/b' ] } | ${ [] }
            ${ 'a??d' } | ${ [ 'abcd' ] } | ${ [] }
            ${ '*?' } | ${ [
    'a', 'b', 'c', 'ab', 'abc', 'abd', 'abcd', 'bc', 'ba', 'aa', 'aaa', 'x', 'xyz', 'a.b', 'a.js', 'a.ts',
    'a.d.ts', 'a.spec.ts', 'b.js', 'index.ts', 'index.js', 'main.cjs', 'main.mjs', 'readme.md', 'A.TS', 'a-b',
    'a_b', 'a b', 'a1', 'a9', 'z', '1', '12', 'a.', '*', '?', '[a]', '{a,b}', 'a(b)', 'a+b', 'a|b', 'a$b', 'a^b',
    '!a', '@a', 'a!', 'a.b.c'
] } | ${ [] }
            ${ '?*' } | ${ [
    'a', 'b', 'c', 'ab', 'abc', 'abd', 'abcd', 'bc', 'ba', 'aa', 'aaa', 'x', 'xyz', 'a.b', 'a.js', 'a.ts',
    'a.d.ts', 'a.spec.ts', 'b.js', 'index.ts', 'index.js', 'main.cjs', 'main.mjs', 'readme.md', 'A.TS', 'a-b',
    'a_b', 'a b', 'a1', 'a9', 'z', '1', '12', 'a.', '*', '?', '[a]', '{a,b}', 'a(b)', 'a+b', 'a|b', 'a$b', 'a^b',
    '!a', '@a', 'a!', 'a.b.c'
] } | ${ [] }
            ${ '?*?' } | ${ [
    'ab', 'abc', 'abd', 'abcd', 'bc', 'ba', 'aa', 'aaa', 'xyz', 'a.b', 'a.js', 'a.ts', 'a.d.ts', 'a.spec.ts',
    'b.js', 'index.ts', 'index.js', 'main.cjs', 'main.mjs', 'readme.md', 'A.TS', 'a-b', 'a_b', 'a b', 'a1', 'a9',
    '12', 'a.', '[a]', '{a,b}', 'a(b)', 'a+b', 'a|b', 'a$b', 'a^b', '!a', '@a', 'a!', 'a.b.c'
] } | ${ [] }
        `('should match $glob against exactly its paths', ({ glob, matches, skipped }: any) => {
            const regex = globToRegExp(glob);

            expect(PATHS.filter(path => !(<Array<string>> skipped).includes(path) && regex.test(path))).toEqual(matches);
        });
    });

    describe('the ** globstar', () => {
        test.each`
            glob | matches | skipped
            ${ '**' } | ${ [
    'a', 'b', 'c', 'ab', 'abc', 'abd', 'abcd', 'bc', 'ba', 'aa', 'aaa', 'x', 'xyz', 'a.b', 'a.js', 'a.ts',
    'a.d.ts', 'a.spec.ts', 'b.js', 'index.ts', 'index.js', 'main.cjs', 'main.mjs', 'readme.md', 'A.TS', 'a-b',
    'a_b', 'a b', 'a1', 'a9', 'z', '1', '12', 'src/a.ts', 'src/b.js', 'src/a/b.ts', 'src/a/b/c.ts', 'src/index.ts',
    'src/a.spec.ts', 'src/a/b.spec.ts', 'lib/a.ts', 'lib/a/b.js', 'test/a.ts', 'a/b', 'a/b/c', 'a/b/c/d', 'a/x/b',
    'a/x/y/b', 'b/a', 'x/a/b', 'src/node_modules/a.js', 'node_modules/a/index.js', 'docs/a.md', 'src/a.d.ts', 'a.',
    '*', '?', '[a]', '{a,b}', 'a(b)', 'a+b', 'a|b', 'a$b', 'a^b', '!a', '@a', 'a!', 'a.b.c'
] } | ${ [] }
            ${ '**/*' } | ${ [
    'a', 'b', 'c', 'ab', 'abc', 'abd', 'abcd', 'bc', 'ba', 'aa', 'aaa', 'x', 'xyz', 'a.b', 'a.js', 'a.ts',
    'a.d.ts', 'a.spec.ts', 'b.js', 'index.ts', 'index.js', 'main.cjs', 'main.mjs', 'readme.md', 'A.TS', 'a-b',
    'a_b', 'a b', 'a1', 'a9', 'z', '1', '12', 'src/a.ts', 'src/b.js', 'src/a/b.ts', 'src/a/b/c.ts', 'src/index.ts',
    'src/a.spec.ts', 'src/a/b.spec.ts', 'lib/a.ts', 'lib/a/b.js', 'test/a.ts', 'a/b', 'a/b/c', 'a/b/c/d', 'a/x/b',
    'a/x/y/b', 'b/a', 'x/a/b', 'src/node_modules/a.js', 'node_modules/a/index.js', 'docs/a.md', 'src/a.d.ts', 'a.',
    '*', '?', '[a]', '{a,b}', 'a(b)', 'a+b', 'a|b', 'a$b', 'a^b', '!a', '@a', 'a!', 'a.b.c'
] } | ${ [] }
            ${ '**/*.ts' } | ${ [
    'a.ts', 'a.d.ts', 'a.spec.ts', 'index.ts', 'src/a.ts', 'src/a/b.ts', 'src/a/b/c.ts', 'src/index.ts',
    'src/a.spec.ts', 'src/a/b.spec.ts', 'lib/a.ts', 'test/a.ts', 'src/a.d.ts'
] } | ${ [] }
            ${ '**/a' } | ${ [ 'a', 'b/a' ] } | ${ [] }
            ${ '**/b' } | ${ [ 'b', 'a/b', 'a/x/b', 'a/x/y/b', 'x/a/b' ] } | ${ [] }
            ${ 'a/**' } | ${ [ 'a/b', 'a/b/c', 'a/b/c/d', 'a/x/b', 'a/x/y/b' ] } | ${ [ 'a' ] }
            ${ 'a/**/b' } | ${ [ 'a/b', 'a/x/b', 'a/x/y/b' ] } | ${ [] }
            ${ 'a/**/c' } | ${ [ 'a/b/c' ] } | ${ [] }
            ${ 'src/**' } | ${ [
    'src/a.ts', 'src/b.js', 'src/a/b.ts', 'src/a/b/c.ts', 'src/index.ts', 'src/a.spec.ts', 'src/a/b.spec.ts',
    'src/node_modules/a.js', 'src/a.d.ts'
] } | ${ [] }
            ${ 'src/**/*.ts' } | ${ [ 'src/a.ts', 'src/a/b.ts', 'src/a/b/c.ts', 'src/index.ts', 'src/a.spec.ts', 'src/a/b.spec.ts', 'src/a.d.ts' ] } | ${ [] }
            ${ 'src/**/a.ts' } | ${ [ 'src/a.ts' ] } | ${ [] }
            ${ '**/a/**' } | ${ [
    'src/a/b.ts', 'src/a/b/c.ts', 'src/a/b.spec.ts', 'lib/a/b.js', 'a/b', 'a/b/c', 'a/b/c/d', 'a/x/b', 'a/x/y/b',
    'x/a/b', 'node_modules/a/index.js'
] } | ${ [ 'a', 'b/a' ] }
            ${ '**/node_modules/**' } | ${ [ 'src/node_modules/a.js', 'node_modules/a/index.js' ] } | ${ [] }
            ${ 'a/**/**/b' } | ${ [ 'a/b', 'a/x/b', 'a/x/y/b' ] } | ${ [] }
            ${ '**/*.spec.ts' } | ${ [ 'a.spec.ts', 'src/a.spec.ts', 'src/a/b.spec.ts' ] } | ${ [] }
            ${ '**/x/**/b' } | ${ [ 'a/x/b', 'a/x/y/b', 'x/a/b' ] } | ${ [] }
        `('should match $glob against exactly its paths', ({ glob, matches, skipped }: any) => {
            const regex = globToRegExp(glob);

            expect(PATHS.filter(path => !(<Array<string>> skipped).includes(path) && regex.test(path))).toEqual(matches);
        });
    });

    describe('character classes', () => {
        test.each`
            glob | matches | skipped
            ${ '[ab]' } | ${ [ 'a', 'b' ] } | ${ [] }
            ${ '[abc]' } | ${ [ 'a', 'b', 'c' ] } | ${ [] }
            ${ '[a-c]' } | ${ [ 'a', 'b', 'c' ] } | ${ [] }
            ${ '[a-z]' } | ${ [ 'a', 'b', 'c', 'x', 'z' ] } | ${ [] }
            ${ '[0-9]' } | ${ [ '1' ] } | ${ [] }
            ${ '[!a]' } | ${ [] } | ${ [ 'a', 'b', 'c', 'x', 'z', '1', '*', '?' ] }
            ${ '[^a]' } | ${ [ 'b', 'c', 'x', 'z', '1', '*', '?' ] } | ${ [] }
            ${ '[!a-c]' } | ${ [] } | ${ [ 'a', 'b', 'c', 'x', 'z', '1', '*', '?' ] }
            ${ 'a[bc]' } | ${ [ 'ab' ] } | ${ [] }
            ${ 'a[b-d]c' } | ${ [ 'abc' ] } | ${ [] }
            ${ '[ab]*' } | ${ [
    'a', 'b', 'ab', 'abc', 'abd', 'abcd', 'bc', 'ba', 'aa', 'aaa', 'a.b', 'a.js', 'a.ts', 'a.d.ts', 'a.spec.ts',
    'b.js', 'a-b', 'a_b', 'a b', 'a1', 'a9', 'a.', 'a(b)', 'a+b', 'a|b', 'a$b', 'a^b', 'a!', 'a.b.c'
] } | ${ [] }
            ${ '*[ab]' } | ${ [
    'a', 'b', 'ab', 'ba', 'aa', 'aaa', 'a.b', 'a-b', 'a_b', 'a b', 'a+b', 'a|b', 'a$b', 'a^b', '!a', '@a' 
] } | ${ [] }
            ${ '[a-z][0-9]' } | ${ [ 'a1', 'a9' ] } | ${ [] }
            ${ '[ab].ts' } | ${ [ 'a.ts' ] } | ${ [] }
            ${ 'src/[ab].ts' } | ${ [ 'src/a.ts' ] } | ${ [] }
            ${ '[]a]' } | ${ [ 'a' ] } | ${ [] }
            ${ '[a-]' } | ${ [ 'a' ] } | ${ [] }
            ${ '[.]*' } | ${ [ '.a', '.env', '.env.local' ] } | ${ [] }
            ${ 'a[.]b' } | ${ [ 'a.b' ] } | ${ [] }
        `('should match $glob against exactly its paths', ({ glob, matches, skipped }: any) => {
            const regex = globToRegExp(glob);

            expect(PATHS.filter(path => !(<Array<string>> skipped).includes(path) && regex.test(path))).toEqual(matches);
        });
    });

    describe('brace alternatives', () => {
        test.each`
            glob | matches | skipped
            ${ '{a,b}' } | ${ [ 'a', 'b' ] } | ${ [ '{a,b}' ] }
            ${ '{a,b,c}' } | ${ [ 'a', 'b', 'c' ] } | ${ [] }
            ${ 'a{b,c}' } | ${ [ 'ab' ] } | ${ [] }
            ${ '{a,b}c' } | ${ [ 'bc' ] } | ${ [] }
            ${ '*.{ts,js}' } | ${ [ 'a.js', 'a.ts', 'a.d.ts', 'a.spec.ts', 'b.js', 'index.ts', 'index.js' ] } | ${ [] }
            ${ '*.{js,ts,md}' } | ${ [ 'a.js', 'a.ts', 'a.d.ts', 'a.spec.ts', 'b.js', 'index.ts', 'index.js', 'readme.md' ] } | ${ [] }
            ${ 'src/{a,b}.ts' } | ${ [ 'src/a.ts' ] } | ${ [] }
            ${ '{src,lib}/**/*.ts' } | ${ [
    'src/a.ts', 'src/a/b.ts', 'src/a/b/c.ts', 'src/index.ts', 'src/a.spec.ts', 'src/a/b.spec.ts', 'lib/a.ts',
    'src/a.d.ts'
] } | ${ [] }
            ${ '{a,{b,c}}' } | ${ [ 'a', 'b', 'c' ] } | ${ [] }
            ${ 'a{b,{c,d}}' } | ${ [ 'ab' ] } | ${ [] }
            ${ '{a,}' } | ${ [ 'a' ] } | ${ [] }
            ${ '{,a}b' } | ${ [ 'b', 'ab' ] } | ${ [] }
            ${ '{abc}' } | ${ [] } | ${ [] }
            ${ '{a}' } | ${ [] } | ${ [] }
            ${ 'a{' } | ${ [] } | ${ [] }
            ${ 'a}' } | ${ [] } | ${ [] }
            ${ '{a,b' } | ${ [] } | ${ [] }
            ${ '{a/b,c}' } | ${ [ 'c', 'a/b' ] } | ${ [] }
            ${ 'main.{c,m}js' } | ${ [ 'main.cjs', 'main.mjs' ] } | ${ [] }
        `('should match $glob against exactly its paths', ({ glob, matches, skipped }: any) => {
            const regex = globToRegExp(glob);

            expect(PATHS.filter(path => !(<Array<string>> skipped).includes(path) && regex.test(path))).toEqual(matches);
        });
    });

    describe('extglob groups', () => {
        test.each`
            glob | matches | skipped
            ${ '@(a|b)' } | ${ [ 'a', 'b' ] } | ${ [] }
            ${ '@(a|b)c' } | ${ [ 'bc' ] } | ${ [] }
            ${ '@(a)' } | ${ [ 'a' ] } | ${ [] }
            ${ '?(a)' } | ${ [ 'a' ] } | ${ [] }
            ${ '?(a)b' } | ${ [ 'b', 'ab' ] } | ${ [] }
            ${ '?(a|b)c' } | ${ [ 'c', 'bc' ] } | ${ [] }
            ${ '*(a)' } | ${ [ 'a', 'aa', 'aaa' ] } | ${ [] }
            ${ '*(a|b)' } | ${ [ 'a', 'b', 'ab', 'ba', 'aa', 'aaa' ] } | ${ [] }
            ${ '*(a)b' } | ${ [ 'b', 'ab' ] } | ${ [] }
            ${ '+(a)' } | ${ [ 'a', 'aa', 'aaa' ] } | ${ [] }
            ${ '+(a|b)' } | ${ [ 'a', 'b', 'ab', 'ba', 'aa', 'aaa' ] } | ${ [] }
            ${ '+(a)b' } | ${ [ 'ab' ] } | ${ [] }
            ${ '+(ab)' } | ${ [ 'ab' ] } | ${ [] }
            ${ 'a@(b|c)' } | ${ [ 'ab' ] } | ${ [] }
            ${ '*.@(js|ts)' } | ${ [ 'a.js', 'a.ts', 'a.d.ts', 'a.spec.ts', 'b.js', 'index.ts', 'index.js' ] } | ${ [] }
            ${ '@(src|lib)/*.ts' } | ${ [ 'src/a.ts', 'src/index.ts', 'src/a.spec.ts', 'lib/a.ts', 'src/a.d.ts' ] } | ${ [] }
            ${ 'main.@(c|m)js' } | ${ [ 'main.cjs', 'main.mjs' ] } | ${ [] }
            ${ '+([ab])c' } | ${ [ 'abc', 'bc' ] } | ${ [] }
            ${ '@(a*|b)' } | ${ [
    'a', 'b', 'ab', 'abc', 'abd', 'abcd', 'aa', 'aaa', 'a.b', 'a.js', 'a.ts', 'a.d.ts', 'a.spec.ts', 'a-b', 'a_b',
    'a b', 'a1', 'a9', 'a.', 'a(b)', 'a+b', 'a|b', 'a$b', 'a^b', 'a!', 'a.b.c'
] } | ${ [] }
            ${ '@(*.ts|*.js)' } | ${ [ 'a.js', 'a.ts', 'a.d.ts', 'a.spec.ts', 'b.js', 'index.ts', 'index.js' ] } | ${ [] }
            ${ '?(*.)ts' } | ${ [ 'a.ts', 'a.d.ts', 'a.spec.ts', 'index.ts' ] } | ${ [] }
        `('should match $glob against exactly its paths', ({ glob, matches, skipped }: any) => {
            const regex = globToRegExp(glob);

            expect(PATHS.filter(path => !(<Array<string>> skipped).includes(path) && regex.test(path))).toEqual(matches);
        });
    });

    describe('extglob negation', () => {
        test.each`
            glob | matches | skipped
            ${ '!(a)' } | ${ [
    'b', 'c', 'ab', 'abc', 'abd', 'abcd', 'bc', 'ba', 'aa', 'aaa', 'x', 'xyz', 'a.b', 'a.js', 'a.ts', 'a.d.ts',
    'a.spec.ts', 'b.js', 'index.ts', 'index.js', 'main.cjs', 'main.mjs', 'readme.md', 'A.TS', 'a-b', 'a_b', 'a b',
    'a1', 'a9', 'z', '1', '12', 'a.', '*', '?', '[a]', '{a,b}', 'a(b)', 'a+b', 'a|b', 'a$b', 'a^b', '!a', '@a',
    'a!', 'a.b.c'
] } | ${ [ '.a', '.env', '.env.local' ] }
            ${ '!(a|b)' } | ${ [
    'c', 'ab', 'abc', 'abd', 'abcd', 'bc', 'ba', 'aa', 'aaa', 'x', 'xyz', 'a.b', 'a.js', 'a.ts', 'a.d.ts',
    'a.spec.ts', 'b.js', 'index.ts', 'index.js', 'main.cjs', 'main.mjs', 'readme.md', 'A.TS', 'a-b', 'a_b', 'a b',
    'a1', 'a9', 'z', '1', '12', 'a.', '*', '?', '[a]', '{a,b}', 'a(b)', 'a+b', 'a|b', 'a$b', 'a^b', '!a', '@a',
    'a!', 'a.b.c'
] } | ${ [ '.a', '.env', '.env.local' ] }
            ${ '!(a).js' } | ${ [ 'b.js', 'index.js' ] } | ${ [] }
            ${ '!(*.spec).ts' } | ${ [ 'a.ts', 'a.d.ts', 'index.ts' ] } | ${ [] }
            ${ '!(*.spec|*.test).ts' } | ${ [ 'a.ts', 'a.d.ts', 'index.ts' ] } | ${ [] }
            ${ '!(*.d).ts' } | ${ [ 'a.ts', 'a.spec.ts', 'index.ts' ] } | ${ [] }
            ${ '**/!(*.spec).ts' } | ${ [
    'a.ts', 'a.d.ts', 'index.ts', 'src/a.ts', 'src/a/b.ts', 'src/a/b/c.ts', 'src/index.ts', 'lib/a.ts',
    'test/a.ts', 'src/a.d.ts'
] } | ${ [ 'a/.b.ts' ] }
            ${ '**/!(*.spec).{ts,js}' } | ${ [
    'a.js', 'a.ts', 'a.d.ts', 'b.js', 'index.ts', 'index.js', 'src/a.ts', 'src/b.js', 'src/a/b.ts', 'src/a/b/c.ts',
    'src/index.ts', 'lib/a.ts', 'lib/a/b.js', 'test/a.ts', 'src/node_modules/a.js', 'node_modules/a/index.js',
    'src/a.d.ts'
] } | ${ [ 'a/.b.ts' ] }
            ${ 'src/!(a).ts' } | ${ [ 'src/index.ts' ] } | ${ [ 'src/a.spec.ts', 'src/a.d.ts' ] }
            ${ '!(a)/b' } | ${ [] } | ${ [ '.a/b' ] }
            ${ 'a/!(b)' } | ${ [] } | ${ [ 'a/.b', 'a/.b.ts' ] }
            ${ '!(*a)' } | ${ [
    'b', 'c', 'ab', 'abc', 'abd', 'abcd', 'bc', 'x', 'xyz', 'a.b', 'a.js', 'a.ts', 'a.d.ts', 'a.spec.ts', 'b.js',
    'index.ts', 'index.js', 'main.cjs', 'main.mjs', 'readme.md', 'A.TS', 'a-b', 'a_b', 'a b', 'a1', 'a9', 'z', '1',
    '12', 'a.', '*', '?', '[a]', '{a,b}', 'a(b)', 'a+b', 'a|b', 'a$b', 'a^b', 'a!', 'a.b.c'
] } | ${ [ '.env', '.env.local' ] }
            ${ '!(a*)' } | ${ [
    'b', 'c', 'bc', 'ba', 'x', 'xyz', 'b.js', 'index.ts', 'index.js', 'main.cjs', 'main.mjs', 'readme.md', 'A.TS',
    'z', '1', '12', '*', '?', '[a]', '{a,b}', '!a', '@a'
] } | ${ [ '.a', '.env', '.env.local' ] }
            ${ '!(index).ts' } | ${ [ 'a.ts', 'a.d.ts', 'a.spec.ts' ] } | ${ [] }
            ${ 'x!(y)' } | ${ [ 'x', 'xyz' ] } | ${ [] }
        `('should match $glob against exactly its paths', ({ glob, matches, skipped }: any) => {
            const regex = globToRegExp(glob);

            expect(PATHS.filter(path => !(<Array<string>> skipped).includes(path) && regex.test(path))).toEqual(matches);
        });
    });

    describe('escapes', () => {
        test.each`
            glob | matches | skipped
            ${ '\\*' } | ${ [ '*' ] } | ${ [] }
            ${ '\\?' } | ${ [ '?' ] } | ${ [] }
            ${ '\\[a]' } | ${ [ '[a]' ] } | ${ [] }
            ${ '\\{a,b}' } | ${ [ '{a,b}' ] } | ${ [] }
            ${ 'a\\*' } | ${ [] } | ${ [] }
            ${ '\\*.js' } | ${ [] } | ${ [] }
            ${ 'a\\(b\\)' } | ${ [ 'a(b)' ] } | ${ [] }
            ${ 'a\\+b' } | ${ [ 'a+b' ] } | ${ [] }
            ${ '\\!a' } | ${ [ '!a' ] } | ${ [] }
            ${ '\\@a' } | ${ [ '@a' ] } | ${ [] }
            ${ 'a\\|b' } | ${ [ 'a|b' ] } | ${ [] }
        `('should match $glob against exactly its paths', ({ glob, matches, skipped }: any) => {
            const regex = globToRegExp(glob);

            expect(PATHS.filter(path => !(<Array<string>> skipped).includes(path) && regex.test(path))).toEqual(matches);
        });
    });

    describe('literal regular expression characters', () => {
        test.each`
            glob | matches | skipped
            ${ 'a(b)' } | ${ [ 'a(b)' ] } | ${ [ 'ab' ] }
            ${ 'a+b' } | ${ [ 'a+b' ] } | ${ [] }
            ${ 'a$b' } | ${ [ 'a$b' ] } | ${ [] }
            ${ 'a^b' } | ${ [ 'a^b' ] } | ${ [] }
            ${ 'a|b' } | ${ [ 'a|b' ] } | ${ [] }
            ${ '!a' } | ${ [ '!a' ] } | ${ [] }
            ${ '@a' } | ${ [ '@a' ] } | ${ [] }
            ${ 'a!' } | ${ [ 'a!' ] } | ${ [] }
            ${ 'a.b.c' } | ${ [ 'a.b.c' ] } | ${ [] }
        `('should match $glob against exactly its paths', ({ glob, matches, skipped }: any) => {
            const regex = globToRegExp(glob);

            expect(PATHS.filter(path => !(<Array<string>> skipped).includes(path) && regex.test(path))).toEqual(matches);
        });
    });

    describe('dotfiles', () => {
        test.each`
            glob | matches | skipped
            ${ '*' } | ${ [
    'a', 'b', 'c', 'ab', 'abc', 'abd', 'abcd', 'bc', 'ba', 'aa', 'aaa', 'x', 'xyz', 'a.b', 'a.js', 'a.ts',
    'a.d.ts', 'a.spec.ts', 'b.js', 'index.ts', 'index.js', 'main.cjs', 'main.mjs', 'readme.md', 'A.TS', 'a-b',
    'a_b', 'a b', 'a1', 'a9', 'z', '1', '12', 'a.', '*', '?', '[a]', '{a,b}', 'a(b)', 'a+b', 'a|b', 'a$b', 'a^b',
    '!a', '@a', 'a!', 'a.b.c'
] } | ${ [] }
            ${ '.*' } | ${ [ '.a', '.env', '.env.local' ] } | ${ [] }
            ${ '.env*' } | ${ [ '.env', '.env.local' ] } | ${ [] }
            ${ '*.ts' } | ${ [ 'a.ts', 'a.d.ts', 'a.spec.ts', 'index.ts' ] } | ${ [] }
            ${ '**/*' } | ${ [
    'a', 'b', 'c', 'ab', 'abc', 'abd', 'abcd', 'bc', 'ba', 'aa', 'aaa', 'x', 'xyz', 'a.b', 'a.js', 'a.ts',
    'a.d.ts', 'a.spec.ts', 'b.js', 'index.ts', 'index.js', 'main.cjs', 'main.mjs', 'readme.md', 'A.TS', 'a-b',
    'a_b', 'a b', 'a1', 'a9', 'z', '1', '12', 'src/a.ts', 'src/b.js', 'src/a/b.ts', 'src/a/b/c.ts', 'src/index.ts',
    'src/a.spec.ts', 'src/a/b.spec.ts', 'lib/a.ts', 'lib/a/b.js', 'test/a.ts', 'a/b', 'a/b/c', 'a/b/c/d', 'a/x/b',
    'a/x/y/b', 'b/a', 'x/a/b', 'src/node_modules/a.js', 'node_modules/a/index.js', 'docs/a.md', 'src/a.d.ts', 'a.',
    '*', '?', '[a]', '{a,b}', 'a(b)', 'a+b', 'a|b', 'a$b', 'a^b', '!a', '@a', 'a!', 'a.b.c'
] } | ${ [] }
            ${ '**' } | ${ [
    'a', 'b', 'c', 'ab', 'abc', 'abd', 'abcd', 'bc', 'ba', 'aa', 'aaa', 'x', 'xyz', 'a.b', 'a.js', 'a.ts',
    'a.d.ts', 'a.spec.ts', 'b.js', 'index.ts', 'index.js', 'main.cjs', 'main.mjs', 'readme.md', 'A.TS', 'a-b',
    'a_b', 'a b', 'a1', 'a9', 'z', '1', '12', 'src/a.ts', 'src/b.js', 'src/a/b.ts', 'src/a/b/c.ts', 'src/index.ts',
    'src/a.spec.ts', 'src/a/b.spec.ts', 'lib/a.ts', 'lib/a/b.js', 'test/a.ts', 'a/b', 'a/b/c', 'a/b/c/d', 'a/x/b',
    'a/x/y/b', 'b/a', 'x/a/b', 'src/node_modules/a.js', 'node_modules/a/index.js', 'docs/a.md', 'src/a.d.ts', 'a.',
    '*', '?', '[a]', '{a,b}', 'a(b)', 'a+b', 'a|b', 'a$b', 'a^b', '!a', '@a', 'a!', 'a.b.c'
] } | ${ [] }
            ${ '**/*.ts' } | ${ [
    'a.ts', 'a.d.ts', 'a.spec.ts', 'index.ts', 'src/a.ts', 'src/a/b.ts', 'src/a/b/c.ts', 'src/index.ts',
    'src/a.spec.ts', 'src/a/b.spec.ts', 'lib/a.ts', 'test/a.ts', 'src/a.d.ts'
] } | ${ [] }
            ${ '**/.b' } | ${ [ 'a/.b' ] } | ${ [] }
            ${ '**/.b/*' } | ${ [ 'a/.b/c' ] } | ${ [] }
            ${ 'a/*' } | ${ [ 'a/b' ] } | ${ [] }
            ${ 'a/.*' } | ${ [ 'a/.b', 'a/.b.ts' ] } | ${ [] }
            ${ '.git/*' } | ${ [ '.git/config' ] } | ${ [] }
            ${ '.git/**' } | ${ [ '.git/config' ] } | ${ [] }
            ${ '.github/**/*.yml' } | ${ [ '.github/workflows/ci.yml' ] } | ${ [] }
            ${ '{.,}*' } | ${ [
    'a', 'b', 'c', 'ab', 'abc', 'abd', 'abcd', 'bc', 'ba', 'aa', 'aaa', 'x', 'xyz', 'a.b', 'a.js', 'a.ts',
    'a.d.ts', 'a.spec.ts', 'b.js', 'index.ts', 'index.js', 'main.cjs', 'main.mjs', 'readme.md', 'A.TS', 'a-b',
    'a_b', 'a b', 'a1', 'a9', 'z', '1', '12', '.a', '.env', '.env.local', 'a.', '*', '?', '[a]', '{a,b}', 'a(b)',
    'a+b', 'a|b', 'a$b', 'a^b', '!a', '@a', 'a!', 'a.b.c'
] } | ${ [] }
            ${ '?env' } | ${ [] } | ${ [] }
            ${ '.?nv' } | ${ [ '.env' ] } | ${ [] }
            ${ '[.]env' } | ${ [ '.env' ] } | ${ [] }
            ${ 'a/**/c' } | ${ [ 'a/b/c' ] } | ${ [] }
            ${ 'src/**/*.ts' } | ${ [ 'src/a.ts', 'src/a/b.ts', 'src/a/b/c.ts', 'src/index.ts', 'src/a.spec.ts', 'src/a/b.spec.ts', 'src/a.d.ts' ] } | ${ [] }
            ${ '*.env' } | ${ [] } | ${ [] }
            ${ '*.*' } | ${ [
    'a.b', 'a.js', 'a.ts', 'a.d.ts', 'a.spec.ts', 'b.js', 'index.ts', 'index.js', 'main.cjs', 'main.mjs',
    'readme.md', 'A.TS', 'a.b.c'
] } | ${ [ 'a.' ] }
            ${ 'a*' } | ${ [
    'a', 'ab', 'abc', 'abd', 'abcd', 'aa', 'aaa', 'a.b', 'a.js', 'a.ts', 'a.d.ts', 'a.spec.ts', 'a-b', 'a_b',
    'a b', 'a1', 'a9', 'a.', 'a(b)', 'a+b', 'a|b', 'a$b', 'a^b', 'a!', 'a.b.c'
] } | ${ [] }
            ${ '?*' } | ${ [
    'a', 'b', 'c', 'ab', 'abc', 'abd', 'abcd', 'bc', 'ba', 'aa', 'aaa', 'x', 'xyz', 'a.b', 'a.js', 'a.ts',
    'a.d.ts', 'a.spec.ts', 'b.js', 'index.ts', 'index.js', 'main.cjs', 'main.mjs', 'readme.md', 'A.TS', 'a-b',
    'a_b', 'a b', 'a1', 'a9', 'z', '1', '12', 'a.', '*', '?', '[a]', '{a,b}', 'a(b)', 'a+b', 'a|b', 'a$b', 'a^b',
    '!a', '@a', 'a!', 'a.b.c'
] } | ${ [] }
        `('should match $glob against exactly its paths', ({ glob, matches, skipped }: any) => {
            const regex = globToRegExp(glob);

            expect(PATHS.filter(path => !(<Array<string>> skipped).includes(path) && regex.test(path))).toEqual(matches);
        });
    });

    describe('the dot option', () => {
        test.each`
            glob | matches | skipped
            ${ '*' } | ${ [
    'a', 'b', 'c', 'ab', 'abc', 'abd', 'abcd', 'bc', 'ba', 'aa', 'aaa', 'x', 'xyz', 'a.b', 'a.js', 'a.ts',
    'a.d.ts', 'a.spec.ts', 'b.js', 'index.ts', 'index.js', 'main.cjs', 'main.mjs', 'readme.md', 'A.TS', 'a-b',
    'a_b', 'a b', 'a1', 'a9', 'z', '1', '12', '.a', '.env', '.env.local', 'a.', '*', '?', '[a]', '{a,b}', 'a(b)',
    'a+b', 'a|b', 'a$b', 'a^b', '!a', '@a', 'a!', 'a.b.c'
] } | ${ [] }
            ${ '**' } | ${ [
    'a', 'b', 'c', 'ab', 'abc', 'abd', 'abcd', 'bc', 'ba', 'aa', 'aaa', 'x', 'xyz', 'a.b', 'a.js', 'a.ts',
    'a.d.ts', 'a.spec.ts', 'b.js', 'index.ts', 'index.js', 'main.cjs', 'main.mjs', 'readme.md', 'A.TS', 'a-b',
    'a_b', 'a b', 'a1', 'a9', 'z', '1', '12', 'src/a.ts', 'src/b.js', 'src/a/b.ts', 'src/a/b/c.ts', 'src/index.ts',
    'src/a.spec.ts', 'src/a/b.spec.ts', 'lib/a.ts', 'lib/a/b.js', 'test/a.ts', 'a/b', 'a/b/c', 'a/b/c/d', 'a/x/b',
    'a/x/y/b', 'b/a', 'x/a/b', 'src/node_modules/a.js', 'node_modules/a/index.js', 'docs/a.md', 'src/a.d.ts', '.a',
    '.env', '.env.local', '.git/config', '.github/workflows/ci.yml', 'a/.b', 'a/.b/c', 'src/.cache/a.ts', '.a/b',
    'a.', 'a/.b.ts', 'x/.env', '*', '?', '[a]', '{a,b}', 'a(b)', 'a+b', 'a|b', 'a$b', 'a^b', '!a', '@a', 'a!',
    'a.b.c'
] } | ${ [] }
            ${ '**/*' } | ${ [
    'a', 'b', 'c', 'ab', 'abc', 'abd', 'abcd', 'bc', 'ba', 'aa', 'aaa', 'x', 'xyz', 'a.b', 'a.js', 'a.ts',
    'a.d.ts', 'a.spec.ts', 'b.js', 'index.ts', 'index.js', 'main.cjs', 'main.mjs', 'readme.md', 'A.TS', 'a-b',
    'a_b', 'a b', 'a1', 'a9', 'z', '1', '12', 'src/a.ts', 'src/b.js', 'src/a/b.ts', 'src/a/b/c.ts', 'src/index.ts',
    'src/a.spec.ts', 'src/a/b.spec.ts', 'lib/a.ts', 'lib/a/b.js', 'test/a.ts', 'a/b', 'a/b/c', 'a/b/c/d', 'a/x/b',
    'a/x/y/b', 'b/a', 'x/a/b', 'src/node_modules/a.js', 'node_modules/a/index.js', 'docs/a.md', 'src/a.d.ts', '.a',
    '.env', '.env.local', '.git/config', '.github/workflows/ci.yml', 'a/.b', 'a/.b/c', 'src/.cache/a.ts', '.a/b',
    'a.', 'a/.b.ts', 'x/.env', '*', '?', '[a]', '{a,b}', 'a(b)', 'a+b', 'a|b', 'a$b', 'a^b', '!a', '@a', 'a!',
    'a.b.c'
] } | ${ [] }
            ${ '**/*.ts' } | ${ [
    'a.ts', 'a.d.ts', 'a.spec.ts', 'index.ts', 'src/a.ts', 'src/a/b.ts', 'src/a/b/c.ts', 'src/index.ts',
    'src/a.spec.ts', 'src/a/b.spec.ts', 'lib/a.ts', 'test/a.ts', 'src/a.d.ts', 'src/.cache/a.ts', 'a/.b.ts'
] } | ${ [] }
            ${ '?env' } | ${ [ '.env' ] } | ${ [] }
            ${ '[.]env' } | ${ [ '.env' ] } | ${ [] }
            ${ 'a/*' } | ${ [ 'a/b', 'a/.b', 'a/.b.ts' ] } | ${ [] }
            ${ 'src/**/*.ts' } | ${ [
    'src/a.ts', 'src/a/b.ts', 'src/a/b/c.ts', 'src/index.ts', 'src/a.spec.ts', 'src/a/b.spec.ts', 'src/a.d.ts',
    'src/.cache/a.ts'
] } | ${ [] }
            ${ '*.*' } | ${ [
    'a.b', 'a.js', 'a.ts', 'a.d.ts', 'a.spec.ts', 'b.js', 'index.ts', 'index.js', 'main.cjs', 'main.mjs',
    'readme.md', 'A.TS', '.a', '.env', '.env.local', 'a.b.c'
] } | ${ [ 'a.' ] }
            ${ '.*' } | ${ [ '.a', '.env', '.env.local' ] } | ${ [] }
            ${ '.git/*' } | ${ [ '.git/config' ] } | ${ [] }
        `('should match $glob against exactly its paths with dot set', ({ glob, matches, skipped }: any) => {
            const regex = globToRegExp(glob, { dot: true });

            expect(PATHS.filter(path => !(<Array<string>> skipped).includes(path) && regex.test(path))).toEqual(matches);
        });
    });

    describe('the i flag', () => {
        test.each`
            glob | matches | skipped
            ${ 'a.ts' } | ${ [ 'a.ts', 'A.TS' ] } | ${ [] }
            ${ 'src/*.ts' } | ${ [ 'src/a.ts', 'src/index.ts', 'src/a.spec.ts', 'src/a.d.ts' ] } | ${ [] }
            ${ 'A*' } | ${ [
    'a', 'ab', 'abc', 'abd', 'abcd', 'aa', 'aaa', 'a.b', 'a.js', 'a.ts', 'a.d.ts', 'a.spec.ts', 'A.TS', 'a-b',
    'a_b', 'a b', 'a1', 'a9', 'a.', 'a(b)', 'a+b', 'a|b', 'a$b', 'a^b', 'a!', 'a.b.c'
] } | ${ [] }
            ${ '*.TS' } | ${ [ 'a.ts', 'a.d.ts', 'a.spec.ts', 'index.ts', 'A.TS' ] } | ${ [] }
            ${ '[a-z].ts' } | ${ [ 'a.ts', 'A.TS' ] } | ${ [] }
        `('should match $glob against exactly its paths without case', ({ glob, matches, skipped }: any) => {
            const regex = globToRegExp(glob, { flags: 'i' });

            expect(PATHS.filter(path => !(<Array<string>> skipped).includes(path) && regex.test(path))).toEqual(matches);
        });
    });

    // picomatch and minimatch disagree on these, so bash 5 with extglob decides; each path is one name, so / and dots play no part
    describe('extglobs where bash decides', () => {
        test.each`
            glob | matches | misses
            ${ '!(a)b' } | ${ [ 'abb', 'aab', 'abab' ] } | ${ [] }
            ${ '!(a)@(a|b)' } | ${ [ 'a', 'aaa', 'abb', 'aab', 'abab' ] } | ${ [] }
            ${ '?(a|b)?' } | ${ [ 'x', 'ab', 'ba', 'aa', 'ax', 'ac' ] } | ${ [] }
        `('should match $glob as bash does', ({ glob, matches, misses }: any) => {
            const regex = globToRegExp(glob);

            expect((<Array<string>> matches).filter(path => !regex.test(path))).toEqual([]);
            expect((<Array<string>> misses).filter(path => regex.test(path))).toEqual([]);
        });
    });

    // Where xGlob chooses one reading on purpose; the docs list each one
    describe('deliberate differences', () => {
        test('should test !( ... ) against the rest of its segment, as minimatch does, not against each split as bash does', () => {
            expect(globToRegExp('!(a)*').test('a')).toBe(false);
            expect(globToRegExp('!(a)*').test('ab')).toBe(false);
            expect(globToRegExp('!(a)*').test('ba')).toBe(true);
        });

        test('should let a class that lists the dot match a leading dot, as picomatch and minimatch do', () => {
            expect(globToRegExp('[.]env').test('.env')).toBe(true);
            expect(globToRegExp('[!a]env').test('.env')).toBe(false);
            expect(globToRegExp('[a-z]env').test('.env')).toBe(false);
        });

        test('should keep !( ... ) from matching a leading dot, as bash does without dotglob', () => {
            expect(globToRegExp('!(a)').test('.b')).toBe(false);
            expect(globToRegExp('!(a)', { dot: true }).test('.b')).toBe(true);
        });
    });
});
