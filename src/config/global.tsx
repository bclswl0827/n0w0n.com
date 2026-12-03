import { mdiChat, mdiGithub, mdiRssBox } from '@mdi/js';

export const GlobalConfig = {
    site_settings: {
        base: '/',
        domain: 'n0w0n.com',
        https: true,
        title: 'The [object Object]',
        language: 'en',
        copyright: 'Posts are available under the Creative Commons Attribution-ShareAlike License 4.0, additional terms may apply.',
        posts_per_page: 5
    },
    author_settings: {
        name: 'unknown netizen',
        description: 'If the ground shakes, check my last commit.',
        links: [
            {
                icon: mdiGithub,
                name: 'GitHub',
                link: 'https://github.com/bclswl0827'
            },
            {
                icon: mdiChat,
                name: 'Telegram',
                link: 'https://t.me/ttyAMA0'
            },
            {
                icon: mdiRssBox,
                name: 'RSS',
                link: '/atom.xml'
            }
        ],
        avatar: '/avatar.jpg'
    }
};
