/**
 * Imports
 */

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

/**
 * Tests
 */

const ALIASES: Record<string, string> = { '@components/': 'src/components/', '@constants/': 'src/constants/' };

// Every module that the package entry reaches, and every import specifier each one holds
const reach = (file: string, seen = new Map<string, Array<string>>()): Map<string, Array<string>> => {
    if (seen.has(file)) return seen;
    const code = readFileSync(join(process.cwd(), file), 'utf8');
    const imports = [ ...code.matchAll(/^(?:import|export)\s[^'"]*?from\s+'([^']+)'/gm) ].map(match => match[1]);
    seen.set(file, imports);

    for (const specifier of imports) {
        const alias = Object.keys(ALIASES).find(prefix => specifier.startsWith(prefix));
        if (alias) reach(`${ ALIASES[alias] }${ specifier.slice(alias.length) }.ts`, seen);
        else if (specifier.startsWith('.')) reach(`${ join(dirname(file), specifier) }.ts`, seen);
    }

    return seen;
};

describe('the package entry', () => {
    test('should import nothing outside the package, so it runs on any engine', () => {
        const inside = (specifier: string): boolean => specifier.startsWith('.') || Object.keys(ALIASES).some(prefix => specifier.startsWith(prefix));
        const outside = [ ...reach('src/index.ts') ].flatMap(([ file, imports ]) => imports.filter(specifier => !inside(specifier)).map(specifier => `${ file }: ${ specifier }`));

        expect(outside).toEqual([]);
    });

    test('should reach the glob compiler and its constants only', () => {
        expect([ ...reach('src/index.ts').keys() ].sort()).toEqual([
            'src/components/glob.component.ts',
            'src/components/interfaces/glob-component.interface.ts',
            'src/constants/char.constant.ts',
            'src/constants/glob.constant.ts',
            'src/index.ts'
        ]);
    });

    test('should leave the file walk, which needs Node.js, to the node entry', () => {
        expect(reach('src/node.ts').get('src/components/files.component.ts')).toEqual(expect.arrayContaining([ 'node:fs', 'node:path' ]));
    });
});

describe('tree shaking', () => {
    test('should declare the package free of side effects', () => {
        expect(JSON.parse(readFileSync(join(process.cwd(), 'package.json'), 'utf8')).sideEffects).toBe(false);
    });

    test('should build without keepNames, whose name calls run on import', () => {
        expect(readFileSync(join(process.cwd(), 'config.xbuild.ts'), 'utf8')).not.toMatch(/^\s*keepNames:/m);
    });

    test('should run nothing at the top level of a module, so a bundler can drop every export it does not use', () => {
        const value = /const\s\w+(?::[^=]+)? = (?:\{|\[|'|`|\d|\/)/;
        const declaration = new RegExp(
            `^(?:$|//|/\\*\\*|\\s|\\*|}|\\]|\\)|import\\s|export\\s+(?:\\{|\\*|type\\s)|(?:export\\s+)?(?:function\\s|const\\s+enum\\s|interface\\s|type\\s|${ value.source }))`
        );
        const statements = [ ...new Set([ ...reach('src/index.ts').keys(), ...reach('src/node.ts').keys() ]) ].flatMap(file =>
            readFileSync(join(process.cwd(), file), 'utf8').split('\n').filter(line => !declaration.test(line)).map(line => `${ file }: ${ line }`)
        );

        expect(statements).toEqual([]);
    });
});
