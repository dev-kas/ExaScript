import ts from "typescript";
import { variableIdMap } from "./variableMap.js";
import dispatch from "./dispatcher.js";

export default function VariableDeclaration(node: ts.VariableDeclaration, output: string[]): void {
    if (node.initializer === undefined) {
        // TODO: maybe use some default value in future.
        throw new Error("Variable must have an initializer");
    }
    dispatch(node.initializer, output);
    if (ts.isIdentifier(node.name)) {
        const name = node.name.escapedText;
        variableIdMap.set(name.toString(), variableIdMap.size);
        output.push(`    mov DWORD PTR -${variableIdMap.size * 4}[rbp], eax`);
        output.push(`    mov eax, DWORD PTR -${variableIdMap.size * 4}[rbp]`);
    } else {
        throw new Error("Destructuring is not supported yet");
    }
}
