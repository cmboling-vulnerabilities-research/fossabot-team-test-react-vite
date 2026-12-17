// Custom Vite plugin used by vite.config.js.
// Reaches: postcss().process (sourceMappingURL / map.prev handling, stringify),
//          micromatch / micromatch.isMatch, braces.expand
import postcss from 'postcss';
import micromatch from 'micromatch';
import braces from 'braces';

const DEFAULT_PATTERNS = ['src/**/*.{js,jsx}', '!src/**/*.test.{js,jsx}'];

// postcss plugin: prefixes wiki theme variables. The vulnerable part is the
// postcss.process() call below with `from` unset and map.prev auto-loading.
const wikiThemeVars = (opts = {}) => ({
  postcssPlugin: 'wiki-theme-vars',
  Declaration(decl) {
    if (decl.prop.startsWith('--wiki-') && opts.prefix) {
      decl.prop = decl.prop.replace('--wiki-', `--${opts.prefix}-`);
    }
  },
});
wikiThemeVars.postcss = true;

export function expandThemeGlobs(pattern) {
  // braces.expand on a config-provided pattern (CVE-2024-4068 resource consumption)
  return braces.expand(pattern);
}

export function selectFiles(ids, patterns = DEFAULT_PATTERNS) {
  // micromatch with config-provided patterns (CVE-2024-4067 ReDoS)
  return micromatch(ids, patterns);
}

export async function processWikiCss(css, prefix) {
  const result = await postcss([wikiThemeVars({ prefix })]).process(css, {
    // `from` intentionally left unset (GHSA-fxqj-rqcc-2cmp / GHSA-6g55-p6wh-862q)
    map: { inline: false, annotation: false, prev: undefined },
  });
  return result.css;
}

export default function wikiAssetsPlugin(options = {}) {
  const patterns = options.patterns || DEFAULT_PATTERNS;
  const themeGlob = options.themeGlob || 'theme-{light,dark}-{a..c}';
  return {
    name: 'wiki-assets',
    enforce: 'pre',
    buildStart() {
      this.themeVariants = expandThemeGlobs(themeGlob);
    },
    async transform(code, id) {
      if (id.endsWith('.css')) {
        return { code: await processWikiCss(code, options.prefix || 'tw'), map: null };
      }
      if (micromatch.isMatch(id.replace(/\\/g, '/'), patterns.map((p) => `**/${p}`))) {
        return null;
      }
      return null;
    },
  };
}
