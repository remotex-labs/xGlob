/**
 * Type-only imports erased during TypeScript compilation.
 */

import type { xBuildConfig } from '@remotex-labs/xbuild';

/**
 * Imports
 */

import { version } from 'process';
import pkg from './package.json' with { type: 'json' };

/**
 * Config build
 */

export const config: xBuildConfig = {
    common: {
        esbuild: {
            bundle: true,
            minify: true,
            outdir: 'dist',
            format: 'esm',
            packages: 'external',
            sourcemap: 'linked',
            sourceRoot: `https://github.com/remotex-labs/xGlob/tree/v${ pkg.version }/`
        }
    },
    variants: {
        index: {
            esbuild: {
                target: [ 'es2022' ],
                platform: 'neutral',
                entryPoints: {
                    'index': 'src/index.ts'
                }
            }
        },
        node: {
            esbuild: {
                target: [ `node${ version.slice(1) }` ],
                platform: 'node',
                entryPoints: {
                    'node': 'src/node.ts'
                }
            }
        }
    }
};
