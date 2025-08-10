import ts from "typescript";
import { ScopeManager } from "@codegen/internal/scopeManager.js";

export default function NumericLiteral(node: ts.NumericLiteral, output: string[], _scopeManager: ScopeManager): void {
    output.push(`    mov rax, ${node.text}`);
}