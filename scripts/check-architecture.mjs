import { readFileSync, readdirSync } from 'node:fs';
import { resolve, dirname, relative, extname } from 'node:path';

const root = resolve('src');
function files(dir) { return readdirSync(dir, { withFileTypes: true }).flatMap(entry => entry.isDirectory() ? files(resolve(dir, entry.name)) : [resolve(dir, entry.name)]).filter(file => /\.[cm]?[jt]sx?$/.test(file)); }
export function violations(file, content) {
  const area = relative(root, resolve(file)).split(/[\\/]/)[0];
  const imports = [...content.matchAll(/(?:import|export)\s+(?:[^'";]*?\s+from\s+)?['"]([^'"]+)['"]|import\s*\(\s*['"]([^'"]+)['"]\s*\)/g)].map(match => match[1] ?? match[2]);
  return imports.flatMap(specifier => {
    const target = specifier.startsWith('@/') ? resolve(root, specifier.slice(2)) : specifier.startsWith('.') ? resolve(dirname(file), specifier) : null;
    const targetArea = target ? relative(root, target).split(/[\\/]/)[0] : null;
    const bad = area === 'domain' ? targetArea && targetArea !== 'domain' || /^(react|next(?:\/|$)|server-only|client-only|@supabase|openai)/.test(specifier) : area === 'application' ? ['app','components','features','adapters'].includes(targetArea) || /^(react|next(?:\/|$)|@supabase|openai)/.test(specifier) : false;
    const clientServer = content.includes('"use client"') || content.includes("'use client'") ? specifier === 'server-only' || targetArea === 'adapters' && target?.includes('server') : false;
    return bad || clientServer ? [`${relative(root, file)} -> ${specifier}`] : [];
  });
}
if (process.argv[1] && resolve(process.argv[1]) === resolve('scripts/check-architecture.mjs')) {
  if (process.argv.includes('--negative-fixture')) { const found = violations(resolve(root, 'domain/fixture.ts'), "import { x } from '@/adapters/browser-store';"); if (found.length !== 1) process.exitCode = 1; else console.log('Prohibited import detected'); }
  else {
  const errors = files(root).flatMap(file => violations(file, readFileSync(file, 'utf8')));
  if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; } else console.log(`Architecture boundaries passed (${files(root).length} source files)`);
  }
}
