// SPDX-License-Identifier: MIT
import {readFile, writeFile} from 'node:fs/promises';
import {render} from './render.mjs';
const [input, output] = process.argv.slice(2);
if (!input || !output) { console.error('Usage: node toolkit/generate.mjs input.json output.html'); process.exitCode = 1; }
else { try { await writeFile(output, render(JSON.parse(await readFile(input,'utf8')))); } catch (error) { console.error(error.message); process.exitCode = 1; } }
