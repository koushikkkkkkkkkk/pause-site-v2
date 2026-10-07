import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { parse, walk, lexer, generate } from 'css-tree';

async function styles(directory) {
  const result = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) result.push(...await styles(path));
    else if (path.endsWith('.css')) result.push(path);
  }
  return result;
}

const files = [...await styles('src'), ...await styles('public')];
const failures = [];
for (const file of files) {
  try {
    const tree = parse(await readFile(file, 'utf8'), { positions: true, onParseError: error => { throw error; } });
    walk(tree, function (node) {
      if (node.type !== 'Declaration' || node.property.startsWith('--')) return;
      // Documented mobile-WebKit extension, absent from standard CSS grammar.
      if (node.property === '-webkit-tap-highlight-color') return;
      const property = node.property.replace(/^-(webkit|moz|ms|o)-/, '');
      if (this.atrule?.name === 'font-face') {
        const descriptor = lexer.matchAtruleDescriptor('font-face', property, node.value);
        if (descriptor.error) failures.push(`${file}:${node.loc.start.line}: ${descriptor.error.message}`);
        return;
      }
      if (!lexer.getProperty(property)) {
        failures.push(`${file}:${node.loc.start.line}: Unknown property ${node.property}`);
        return;
      }
      // Runtime custom-property substitution is not statically resolvable.
      if (/var\(/.test(generate(node.value))) return;
      const result = lexer.matchProperty(property, node.value);
      if (result.error) failures.push(`${file}:${node.loc.start.line}: ${result.error.message}`);
    });
  } catch (error) { failures.push(`${file}: ${error.formattedMessage || error.message}`); }
}
if (failures.length) {
  console.error(failures.join('\n'));
  process.exitCode = 1;
} else console.log(`CSS syntax, known properties and static values pass in ${files.length} stylesheets.`);
