import { MakerDMG } from '@electron-forge/maker-dmg';
import { MakerSquirrel } from '@electron-forge/maker-squirrel';
import { WebpackPlugin } from '@electron-forge/plugin-webpack';
import { PublisherGithub } from '@electron-forge/publisher-github';
import type { ForgeConfig } from '@electron-forge/shared-types';
import type { ForgePackagerOptions } from '@electron-forge/shared-types';

import { mainConfig } from './webpack.main.config';
import { rendererConfig } from './webpack.renderer.config';

const config: ForgeConfig = {
    packagerConfig: {
        icon: './assets/icon',
        ...(process.platform === 'darwin' && {
            // Cast: Forge's bundled types predate @electron/osx-sign 1.x options.
            osxSign: {
                identity:
                    'Developer ID Application: Thomas Davis (HZKNM3KL29)',
                hardenedRuntime: true,
                entitlements: './assets/entitlements.plist',
                strictVerify: false,
            } as ForgePackagerOptions['osxSign'],
            // Notarisation runs only when credentials are provided.
            ...(process.env.APPLE_ID &&
                process.env.APPLE_APP_SPECIFIC_PASSWORD && {
                    osxNotarize: {
                        tool: 'notarytool',
                        appleId: process.env.APPLE_ID,
                        appleIdPassword: process.env.APPLE_APP_SPECIFIC_PASSWORD,
                        teamId: 'HZKNM3KL29',
                    },
                }),
        }),
    },
    rebuildConfig: {},
    makers: [
        new MakerDMG({ icon: './assets/icon.icns' }),
        new MakerSquirrel({}),
    ],
    publishers: [
        new PublisherGithub({
            draft: true,
            repository: {
                owner: 'douglasfinlay',
                name: 'cue-note',
            },
            tagPrefix: '',
        }),
    ],
    plugins: [
        new WebpackPlugin({
            mainConfig,
            port: 3100,
            loggerPort: 9100,
            renderer: {
                config: rendererConfig,
                entryPoints: [
                    {
                        html: './src/index.html',
                        js: './src/renderer.tsx',
                        name: 'main_window',
                        preload: {
                            js: './src/preload.ts',
                        },
                    },
                ],
            },
        }),
    ],
};

export default config;
