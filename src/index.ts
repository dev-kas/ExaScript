// Import globals to populate the global scope
import './globals';
import { generate } from '@codegen/index.js';

// Example usage of the global panic function
const output = generate(`
function main(): void {
    let one: int = 1;
    let two: int = one + one;
    console.log(two);
}
`);
console.log(output);
