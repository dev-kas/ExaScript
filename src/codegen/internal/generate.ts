import ts from "typescript";
import dispatch from "@codegen/internal/dispatcher.js";

export default function generate(file: ts.SourceFile): string {
    let output: string[] = [];

    // Metadata
    output.push(`    .file ${JSON.stringify(file.fileName)}`);
    output.push("    .intel_syntax noprefix");
    output.push("    .text");
    output.push("    .globl main");
    output.push("    .type main, @function");

    for (const stmt of file.statements) {
        dispatch(stmt, output);
    }

    output.push(`    .ident ${JSON.stringify(exa.ident)}`);
    output.push("    .section .note.GNU-stack,\"\",@progbits");
    return output.join("\n");
}
