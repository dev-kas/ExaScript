import ts from "typescript";
import dispatch from "./dispatcher.js";

export default function FunctionDeclaration(node: ts.FunctionDeclaration, output: string[]): void {
    const fnName = node.name?.escapedText || "UNK";
    output.push(`    .globl ${fnName}`);
    output.push(`    .type ${fnName}, @function`);
    output.push(`${fnName}:`);
    output.push(`.LFB${fnName}:`);
    output.push(`    .cfi_startproc`);
    output.push("    push rbp");
    output.push("    .cfi_def_cfa_offset 16");
    output.push("    .cfi_offset 6, -16");
    output.push("    mov rbp, rsp");
    output.push("    .cfi_def_cfa_register 6");

    if (node.body) {
        for (const stmt of node.body.statements) {
            dispatch(stmt, output);
        }
    }

    output.push("    pop rbp");
    output.push("    .cfi_def_cfa 7, 8");
    output.push(`    ret`);

    output.push(`    .cfi_endproc`);
    output.push(`.LFE${fnName}:`);
    output.push(`    .size ${fnName}, .-${fnName}`);
}
