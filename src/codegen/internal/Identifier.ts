import { variableIdMap } from "./variableMap.js";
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
    output.push(`    mov eax, DWORD PTR -${id * 4}[rbp]`);
}
