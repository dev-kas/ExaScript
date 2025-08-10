import { variableIdMap } from "@codegen/internal/constants.js";
import ts from "typescript";

export default function Identifier(node: ts.Identifier, output: string[]): void {
    const name = node.escapedText.toString();
    if (!variableIdMap.has(name)) {
        throw new Error(`Identifier ${name} is not defined`);
    }
    const id = variableIdMap.get(name);
    if (id === undefined) {
        throw new Error(`Identifier ${name} is not defined`);
    }
    output.push(`    mov rax, QWORD PTR [rbp - ${(id + 1) * 8}]`);
}
