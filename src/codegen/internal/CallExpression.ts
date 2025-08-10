import ts from "typescript"
import dispatch from "@codegen/internal/dispatcher.js"
import { argumentRegisters } from "@codegen/internal/constants.js";
import { ScopeManager } from "@codegen/internal/scopeManager.js";

export default function CallExpression(node: ts.CallExpression, output: string[], scopeManager: ScopeManager): void {
    const functionName = (node.expression as ts.Identifier).escapedText.toString();
    const numArgs = node.arguments.length;
    let isVariadic = false;

    // TODO: parse imported header files and then find variadic functions then compare with name and check.
    // in this early stage of development, we'll use a hardcoded dictionary
    const variadics = new Set(["printf"]);
    isVariadic = variadics.has(functionName);

    let stackArgsPushed = 0;
    if (numArgs > argumentRegisters.length) {
        for (let i = numArgs - 1; i >= argumentRegisters.length; i--) {
            dispatch(node.arguments[i] as ts.Expression, output, scopeManager);
            output.push(`    push rax`);
            stackArgsPushed++;
        }
    }

    // align the stack to 16 bytes boundary before calling
    let alignmentPadding = 0;
    if (stackArgsPushed % 2 !== 0) {
        output.push(`    sub rsp, 8`);
        alignmentPadding = 8;
    }

    // pop args into regs
    const numRegisterArgs = Math.min(numArgs, argumentRegisters.length);
    for (let i = numRegisterArgs - 1; i >= 0; i--) {
        dispatch(node.arguments[i] as ts.Expression, output, scopeManager);
        output.push(`    mov ${argumentRegisters[i]}, rax`);
    }

    // set RAX for variadic function
    if (isVariadic) output.push(`    xor rax, rax`);

    // use PLT (procedure linkage table) for the call
    output.push(`    call ${functionName}@PLT`);

    // clean up the stack
    const cleanupBytes = stackArgsPushed * 8 + alignmentPadding;

    if (cleanupBytes > 0) {
        output.push(`    add rsp, ${cleanupBytes}`);
    }
}