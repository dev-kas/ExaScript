import ts from "typescript";
import dispatch from "@codegen/internal/dispatcher.js";
import { ScopeManager } from "@codegen/internal/scopeManager.js";

export default function ReturnStatement(node: ts.ReturnStatement, output: string[], scopeManager: ScopeManager): void {
    if (node.expression) {
        dispatch(node.expression, output, scopeManager);
    }
    output.push("    mov rsp, rbp");
    output.push("    pop rbp");
    // output.push("    .cfi_def_cfa 7, 8");
    output.push("    ret");
}
