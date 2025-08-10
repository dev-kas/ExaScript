// Import globals to populate the global scope
import './globals';
import { generate } from '@codegen/index.js';

// Example usage of the global panic function
const output = generate(`
function sum(a,b,c,d,e,f,g,h,i,j,k,l,m): int {
    return a + b + c + d + e + f + g + h + i + j + k + l + m;
}

function main(): int {
    return sum(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13);
}
`);
console.log(output);
