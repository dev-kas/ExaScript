import ts from "typescript";
import { variableIdMap } from "./variableMap.js";
import dispatch from "./dispatcher.js";

export default function VariableDeclaration(node: ts.VariableDeclaration, output: string[]): void {
    if (node.initializer === undefined) {
        // TODO: maybe use some default value in future.
        throw new Error("Variable must have an initializer");
    }
    if (ts.isIdentifier(node.name)) {
        const name = node.name.escapedText.toString();
        const id = variableIdMap.size;
        variableIdMap.set(name, id);
        dispatch(node.initializer, output);
        output.push(`    mov DWORD PTR -${id * 4}[rbp], eax`);
    } else {
        throw new Error("Destructuring is not supported yet");
    }
}
