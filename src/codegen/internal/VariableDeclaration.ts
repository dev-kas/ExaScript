import ts from "typescript";
import dispatch from "@codegen/internal/dispatcher.js";
import { ScopeManager } from "@codegen/internal/scopeManager.js";

export default function VariableDeclaration(node: ts.VariableDeclaration, output: string[], scopeManager: ScopeManager): void {
    if (node.initializer === undefined) {
        // TODO: maybe use some default value in future.
        throw new Error("Variable must have an initializer");
    }
    if (ts.isIdentifier(node.name)) {
        const name = node.name.escapedText.toString();
        dispatch(node.initializer, output, scopeManager);
        const varInfo = scopeManager.declareVariable(name, 'let');
        output.push(`    mov QWORD PTR [rbp - ${varInfo.offset}], rax`);
    } else {
        throw new Error("Destructuring is not supported yet");
    }
}
