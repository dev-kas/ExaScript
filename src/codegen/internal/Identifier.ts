import ts from "typescript";
import { ScopeManager } from "@codegen/internal/scopeManager.js";

export default function Identifier(node: ts.Identifier, output: string[], _scopeManager: ScopeManager): void {
    const name = node.escapedText.toString();
    const varInfo = _scopeManager.lookupVariable(name);
    if (varInfo === undefined) {
        throw new Error(`Identifier ${name} is not defined`);
    }
    output.push(`    mov rax, QWORD PTR [rbp - ${varInfo.offset}]`);
}
