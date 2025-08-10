import ts from "typescript"
import dispatch from "@codegen/internal/dispatcher.js"
import { argumentRegisters } from "@codegen/internal/constants.js";

export default function CallExpression(node: ts.CallExpression, output: string[]): void {
    const functionName = (node.expression as ts.Identifier).escapedText.toString();

    // align the stack to 16 bytes boundary before calling
    output.push("    mov rax, rsp");
    output.push("    and rax, 15"); // check if rsp is 16-bytes aligned
    output.push("    cmp rsp, 0");
    output.push(`    jne .Lcall_aligned_${functionName}_${node.pos}`); // if not 0, its not aligned. this is what we want after our pushes
    output.push("    sub rsp, 8"); // it was aligned, so mis-align it by 8 bytes
    output.push(`.Lcall_aligned_${functionName}_${node.pos}:`);

    // eval and push args to the stack
    for (let i = node.arguments.length - 1; i >= 0; i--) {
        dispatch(node.arguments[i] as ts.Expression, output);
        output.push(`    push rax`);
    }

    // pop args into regs
    for (let i = 0; i < node.arguments.length; i++) {
        if (i < argumentRegisters.length) {
            output.push(`    pop ${argumentRegisters[i]}`);
        } else {
            // for now, no handling for more than 6 args
            break;
        }
    }

    // use PLT (procedure linkage table) for the call
    output.push(`    call ${functionName}@PLT`);

    // TODO: implement stack cleanup if more than 6 args were pushed (not yet implemented)
}