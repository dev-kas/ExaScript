import './globals';
import { generate } from '@codegen/index.js';
import fs from 'node:fs';

const srcCode = fs.readFileSync('test/main.ts', 'utf-8');
const output = generate(srcCode);
console.log(output);
