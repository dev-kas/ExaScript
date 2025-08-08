import ts from "typescript";
import dispatch from "./dispatcher.js";

export default function ReturnStatement(node: ts.ReturnStatement, output: string[]): void {
    if (node.expression) {
        dispatch(node.expression, output);
    }
    output.push("    pop rbp");
    output.push("    .cfi_def_cfa 7, 8");
    output.push("    ret");
}
