import ts from "typescript";
import dispatch from "@codegen/internal/dispatcher.js";
import { ScopeManager } from "@codegen/internal/scopeManager.js";

export default function ExpressionStatement(node: ts.ExpressionStatement, output: string[], scopeManager: ScopeManager): void {
    dispatch(node.expression, output, scopeManager);
}
