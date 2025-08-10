import ts from "typescript";
import dispatch from "@codegen/internal/dispatcher.js";
import { argumentRegisters, variableIdMap } from "@codegen/internal/constants.js";
import { ScopeManager } from "@codegen/internal/scopeManager.js";

export default function FunctionDeclaration(node: ts.FunctionDeclaration, output: string[], _scopeManager: ScopeManager): void {
    const scopeManager = new ScopeManager();

    const fnName = node.name?.escapedText || "UNK";
    // function prologue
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

    // clear the variable map for each new function
    // this prevents variable ids from one function leaking into the next
    variableIdMap.clear();

    // allocate space for local variables and parameters
    const localVars = countLocalVariables(node.body);
    const totalStackSpace = node.parameters.length + localVars; // 64-bit values (8 bytes)
    if (totalStackSpace > 0) {
        const alignedSlots = totalStackSpace % 2 === 0 ? totalStackSpace : totalStackSpace + 1;
        const stackSpaceToAlloc = alignedSlots * 8;
        if (stackSpaceToAlloc > 0) {
            output.push(`    sub rsp, ${stackSpaceToAlloc}`);
        }
    }

    // move args from reg to the stack
    node.parameters.forEach((param, i) => {
        if (ts.isIdentifier(param.name)) {
            const paramName = param.name.escapedText.toString();
            const id = variableIdMap.size;
            variableIdMap.set(paramName, id);
            const localParamOffset = (id + 1) * 8;
            if (i < argumentRegisters.length) {
                // register-based argument path
                output.push(`    mov QWORD PTR [rbp - ${localParamOffset}], ${argumentRegisters[i]}`);
            } else {
                // stack-based argument path
                const callerStackOffset = (i - 6 + 2) * 8;
                output.push(`    mov r10, QWORD PTR [rbp + ${callerStackOffset}]`);
                output.push(`    mov QWORD PTR [rbp - ${localParamOffset}], r10`);
            }
        }
    });

    // evaluate function body
    if (node.body) {
        dispatch(node.body, output, scopeManager);
    }

    // function epilogue
    // some of the epilogue is handled by return statement
    output.push(`    .cfi_endproc`);
    output.push(`.LFE${fnName}:`);
    output.push(`    .size ${fnName}, .-${fnName}`);
}

function countLocalVariables(body: ts.Block | undefined): number {
    if (!body) return 0;
    let count = 0;
    body.statements.forEach(stmt => {
        if (ts.isVariableStatement(stmt)) {
            count += stmt.declarationList.declarations.length;
        }
    });
    return count;
}
