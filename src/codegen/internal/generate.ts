import ts from "typescript";
import dispatch from "@codegen/internal/dispatcher.js";
import { stringLiterals, variableIdMap } from "@codegen/internal/constants.js";
import { ScopeManager } from "@codegen/internal/scopeManager.js";

export default function generate(file: ts.SourceFile): string {
    let output: string[] = [];

    // reset static data for each new file
    stringLiterals.clear();
    variableIdMap.clear();

    // Metadata
    output.push(`    .file ${JSON.stringify(file.fileName)}`);
    output.push("    .intel_syntax noprefix");
    output.push("    .text");

    for (const stmt of file.statements) {
        dispatch(stmt, output, new ScopeManager());
    }

    // .rodata section for strings
    if (stringLiterals.size > 0) {
        output.push("    .section .rodata");
        for (const [literal, label] of stringLiterals) {
            output.push(`${label}:`)
            output.push(`    .asciz ${JSON.stringify(literal)}`);
        }
    }

    output.push(`    .ident ${JSON.stringify(exa.ident)}`);
    output.push("    .section .note.GNU-stack,\"\",@progbits");
    return output.join("\n");
}
