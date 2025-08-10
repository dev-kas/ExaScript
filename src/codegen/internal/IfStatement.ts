import ts from "typescript";
import dispatch from "@codegen/internal/dispatcher.js";
import { ifCounter } from "@codegen/internal/constants.js";
import { ScopeManager } from "@codegen/internal/scopeManager.js";

export default function IfStatement(node: ts.IfStatement, output: string[], scopeManager: ScopeManager): void {
    const currentIf = ifCounter.increment();
    const elseLabel = `.L.ELSE_${currentIf}`;
    const endIfLabel = `.L.END_IF_${currentIf}`;

    // evaluate the condition
    dispatch(node.expression, output, scopeManager);

    // if condition is false (equal to 0)
    output.push(`    cmp rax, 0`);
    output.push(`    je ${elseLabel}`);

    // if condition is true (not equal to 0)
    dispatch(node.thenStatement, output, scopeManager);
    output.push(`    jmp ${endIfLabel}`);

    // else block
    output.push(`${elseLabel}:`);
    if (node.elseStatement) {
        dispatch(node.elseStatement, output, scopeManager);
    }

    // end of statement
    output.push(`${endIfLabel}:`);
}