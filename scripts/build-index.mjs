#!/usr/bin/env node
// Builds a symbol index of the wiki source for the "Developer docs" page.
// Reaches: braces.expand, micromatch, @babel/parser parse, @babel/traverse traverse
// (CVE-2023-45133: traverse path.evaluate()/evaluateTruthy() on crafted code).
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import braces from 'braces';
import micromatch from 'micromatch';
import { parse } from '@babel/parser';
import traverseModule from '@babel/traverse';

const traverse = traverseModule.default || traverseModule;
const ROOT = new URL('..', import.meta.url).pathname;

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (name === 'node_modules' || name === 'dist') continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, out);
    else out.push(relative(ROOT, full));
  }
  return out;
}

export function resolvePatterns(raw) {
  // e.g. "src/{components,hooks,services}/**/*.{js,jsx}" from CLI args
  return braces.expand(raw);
}

export function collectSymbols(file, code) {
  const ast = parse(code, { sourceType: 'module', plugins: ['jsx'] });
  const symbols = [];
  traverse(ast, {
    FunctionDeclaration(path) {
      symbols.push({ file, kind: 'function', name: path.node.id && path.node.id.name });
    },
    VariableDeclarator(path) {
      const init = path.get('init');
      // evaluate() is the vulnerable code path in @babel/traverse < 7.23.2
      const evaluated = init && init.node ? init.evaluate() : { confident: false };
      symbols.push({ file, kind: 'const', name: path.node.id.name, constant: evaluated.confident });
    },
    ConditionalExpression(path) {
      path.get('test').evaluateTruthy();
    },
  });
  return symbols;
}

function main() {
  const raw = process.argv[2] || 'src/{components,hooks,services,renderers,utils}/**/*.{js,jsx}';
  const patterns = resolvePatterns(raw);
  const files = micromatch(walk(ROOT), patterns);
  const index = files.flatMap((f) => collectSymbols(f, readFileSync(join(ROOT, f), 'utf8')));
  const out = join(ROOT, 'src', 'symbol-index.json');
  writeFileSync(out, JSON.stringify(index, null, 2));
  console.log(`indexed ${index.length} symbols from ${files.length} files -> ${relative(ROOT, out)}`);
}

if (import.meta.url === `file://${process.argv[1]}`) main();
