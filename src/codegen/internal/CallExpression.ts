import ts from "typescript"
import dispatch from "@codegen/internal/dispatcher.js"
import { argumentRegisters } from "@codegen/internal/constants.js";

export default function CallExpression(node: ts.CallExpression, output: string[]): void {
    const functionName = (node.expression as ts.Identifier).escapedText.toString();
    const numArgs = node.arguments.length;
    let stackSpaceAllocated = 0;

    // align the stack to 16 bytes boundary before calling
    if (numArgs % 2 !== 0) {
        output.push(`    sub rsp, 8`);
        stackSpaceAllocated += 8;
    }

    // eval and push args to the stack
    for (let i = node.arguments.length - 1; i >= 0; i--) {
        dispatch(node.arguments[i] as ts.Expression, output);
        output.push(`    push rax`);
    }
    stackSpaceAllocated += numArgs * 8;

    // pop args into regs
    const numRegisterArgs = Math.min(numArgs, argumentRegisters.length);
    for (let i = 0; i < numRegisterArgs; i++) {
        output.push(`    pop ${argumentRegisters[i]}`);
    }

    // use PLT (procedure linkage table) for the call
    output.push(`    call ${functionName}@PLT`);

    // clean up the stack
    const numStackArgs = Math.max(0, numArgs - argumentRegisters.length);
    const cleanupBytes = numStackArgs * 8 + (numArgs % 2 !== 0 ? 8 : 0);

    if (cleanupBytes > 0) {
        output.push(`    add rsp, ${cleanupBytes}`);
    }
}