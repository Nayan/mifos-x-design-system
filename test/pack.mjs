/**
 * Copyright since 2026 Mifos Initiative
 *
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

/* The install test. Packs Kasturi the way a release does, installs that file into an empty app with install
   scripts off, and proves the app can import it, type-check against it and render with it. Leaves the packed
   file in the repository root: the release workflow attaches it to the GitHub release. */
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const NAME = '@mifos/kasturi';
const root = path.resolve(import.meta.dirname, '..');
const bin = (name) => path.join(root, 'node_modules', '.bin', name);

const fail = (check, detail) => { console.error(`pack FAIL: ${check}: ${detail}`); process.exit(1); };
const expect = (ok, check, detail) => { if (!ok) fail(check, detail); };
/** Runs a command and returns its stdout. A non-zero exit fails the named check with the end of the command's output. */
const run = (check, cmd, args, cwd = root) => {
  try { return execFileSync(cmd, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }); }
  catch (e) { fail(check, `${cmd} ${args.join(' ')}\n${`${e.stdout || ''}${e.stderr || ''}`.trim().split('\n').slice(-30).join('\n') || e.message}`); }
};

// 1. The packed file has the name apps import and the file name the release links to.
const { version, engines, repository } = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
run('build', 'npm', ['run', 'build:lib']);
const [pack] = JSON.parse(run('pack', 'npm', ['pack', '--json', '--ignore-scripts']));
const tarball = path.join(root, pack.filename);
const expected = `mifos-kasturi-${version}.tgz`;
expect(pack.name === NAME, 'name', `expected ${NAME}, got ${pack.name}`);
expect(pack.filename === expected, 'file name', `expected ${expected}, got ${pack.filename}`);

// 2. It carries the built library and nothing that is only for this repository.
const packed = pack.files.map((f) => f.path);
for (const need of ['dist/lib/components/index.js', 'dist/lib/components/index.d.ts', 'dist/lib/format/index.js', 'dist/theme.css', 'LICENSE', 'NOTICE'])
  expect(packed.includes(need), 'contents', `${need} is missing from the packed file`);
for (const never of ['dist/preview/', 'templates/', 'site/', 'src/components/', 'test/'])
  expect(!packed.some((p) => p.startsWith(never)), 'contents', `${never} must not be in the packed file`);

// 3. The docs name this release, in the repository package.json names. A version bump or a repository move that
//    forgets the install command, the Node floor or the changelog heading fails here, on the pull request, and not
//    after the tag is public.
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const nodeFloor = engines?.node?.match(/\d+\.\d+/)?.[0];
const releaseUrl = `${repository.url.replace(/^git\+/, '').replace(/\.git$/, '')}/releases/download/v${version}/${expected}`;
for (const doc of ['readme.md', 'site/pages/start.tsx']) {
  expect(read(doc).includes(releaseUrl), 'install command', `${doc} does not install ${releaseUrl}`);
  expect(!nodeFloor || read(doc).includes(`Node ${nodeFloor}`), 'Node floor', `package.json engines asks for Node ${nodeFloor} and ${doc} does not say so`);
}
expect(read('CHANGELOG.md').split('\n').some((line) => line.startsWith(`## ${version} `)), 'changelog', `CHANGELOG.md has no "## ${version} ·" heading for the release notes`);

// 4. An empty app installs it with install scripts off. The app is removed however this test ends.
const app = fs.mkdtempSync(path.join(os.tmpdir(), 'kasturi-pack-'));
process.on('exit', () => fs.rmSync(app, { recursive: true, force: true }));
fs.writeFileSync(path.join(app, 'package.json'), JSON.stringify({ private: true, type: 'module' }));
run('install with scripts off', 'npm', ['install', '--ignore-scripts', '--no-audit', '--no-fund', tarball, 'react@19', 'react-dom@19', '@types/react@19', '@types/react-dom@19'], app);
const installed = path.join(app, 'node_modules', ...NAME.split('/'));

// 5. Every entry point the package declares is a file that arrived.
const targets = (node) => (typeof node === 'string' ? [node] : Object.values(node).flatMap(targets));
for (const target of targets(JSON.parse(fs.readFileSync(path.join(installed, 'package.json'), 'utf8')).exports))
  expect(fs.existsSync(path.join(installed, target)), 'entry points', `${target} is declared in exports but is not in the installed package`);

// 6. The formatters carry no React, and reach for nothing outside their own folder that could bring it in.
const formatDir = path.join(installed, 'dist', 'lib', 'format');
for (const file of fs.readdirSync(formatDir).filter((f) => f.endsWith('.js')))
  expect(!/from ['"](react|react-dom|@astryxdesign|@stylexjs|\.\.\/)/.test(fs.readFileSync(path.join(formatDir, file), 'utf8')), 'formatters without React', `dist/lib/format/${file} imports React, Astryx or a file outside dist/lib/format`);

// 7. Plain Node imports the formatters with no bundler.
const text = run('formatters in Node', process.execPath, ['--input-type=module', '-e',
  `import { formatMoney } from '${NAME}/format'; process.stdout.write(formatMoney(1234.5, { currency: 'KES', locale: 'en-KE' })?.text ?? 'null');`], app);
expect(/1,234\.50/.test(text), 'formatters in Node', `formatMoney(1234.5, KES, en-KE) gave ${JSON.stringify(text)}`);

// 8. The app type-checks, and so do Kasturi's own type files: skipLibCheck is off, so a broken path inside any of them
//    is an error. Each @ts-expect-error below also fails when the type it leans on turned into any.
fs.writeFileSync(path.join(app, 'consumer.tsx'), `import { renderToStaticMarkup } from 'react-dom/server';
import { Theme } from '@astryxdesign/core/theme';
import { kasturiTheme } from '${NAME}/theme';
import { TenantProvider, Money } from '${NAME}';
import type { MoneyOptions } from '${NAME}/format';

// @ts-expect-error scale is 'none' | 'auto'. Unused if Kasturi's own types did not resolve.
const badOption: MoneyOptions = { scale: 'wrong' };
// @ts-expect-error same check through the component: Money takes its scale type from MoneyOptions.
const badProp = <Money amount={1} scale="wrong" />;
void badOption; void badProp;

console.log(renderToStaticMarkup(
  <Theme theme={kasturiTheme}>
    <TenantProvider locale="en-KE" currency="KES" timeZone="Africa/Nairobi"><Money amount={1234.5} /></TenantProvider>
  </Theme>,
));
`);
fs.writeFileSync(path.join(app, 'tsconfig.json'), JSON.stringify({
  compilerOptions: { target: 'ES2022', module: 'ESNext', moduleResolution: 'Bundler', jsx: 'react-jsx', strict: true, skipLibCheck: false, noEmit: true },
  include: ['consumer.tsx'],
}));
run('types', bin('tsc'), ['-p', app]);

// 9. The app bundles and renders an amount.
run('bundle', bin('esbuild'), ['consumer.tsx', '--bundle', '--platform=node', '--format=cjs', '--jsx=automatic', '--log-level=warning', '--outfile=out.cjs'], app);
const html = run('render', process.execPath, ['out.cjs'], app);
expect(/1,234\.50/.test(html), 'render', `<Money amount={1234.5} /> rendered ${JSON.stringify(html.slice(0, 200))}`);

const bytes = fs.readFileSync(tarball);
console.log(`pack ok: ${pack.filename} ${bytes.length} bytes sha256 ${createHash('sha256').update(bytes).digest('hex')}`);
