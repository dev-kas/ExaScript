import ts from "typescript";
import dispatch from "@codegen/internal/dispatcher.js";
import { ScopeManager } from "@codegen/internal/scopeManager.js";

export default function Block(node: ts.Block, output: string[], scopeManager: ScopeManager): void {
    scopeManager.enterScope();
    for (const stmt of node.statements) {
        dispatch(stmt, output, scopeManager);
    }
    scopeManager.exitScope();
}