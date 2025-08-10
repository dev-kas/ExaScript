import ts from "typescript"
import { stringLiterals } from "@codegen/internal/constants.js";

export default function StringLiteral(node: ts.StringLiteral, output: string[]): void {
    const literal: string = node.text;
    let label: string;

    if (stringLiterals.has(literal)) {
        label = stringLiterals.get(literal)!;
    } else {
        label = `.L_str_${stringLiterals.size}`;
        stringLiterals.set(literal, label);
    }

    output.push(`    lea rax, [rip + ${label}]`);
}
