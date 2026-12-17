// Loaded by Vite's CSS pipeline; plugins run through postcss.process().
const banner = () => ({
  postcssPlugin: 'teamwiki-banner',
  Once(root, { Comment }) {
    root.prepend(new Comment({ text: 'TeamWiki test fixture: intentionally vulnerable' }));
  },
});
banner.postcss = true;

export default {
  plugins: [banner()],
};
