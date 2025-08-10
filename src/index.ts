// Import globals to populate the global scope
import './globals';
import { generate } from '@codegen/index.js';

// Example usage of the global panic function
const output = generate(`
function sum(x: int, y: int, z: int, w: int, v: int, u: int, t: int): int {
    return x + y + z + w + v + u + t;
}

function main(): int {
    return sum(1, 2, 3, 4, 5, 6, 7); // output: 28
}
`);
console.log(output);
