import ts from "typescript";
import { variableIdMap } from "@codegen/internal/constants.js";
import dispatch from "@codegen/internal/dispatcher.js";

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
        output.push(`    mov QWORD PTR [rbp - ${(id + 1) * 8}], rax`);
    } else {
        throw new Error("Destructuring is not supported yet");
    }
}
