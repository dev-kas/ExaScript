import ts from "typescript";
import dispatch from "@codegen/internal/dispatcher.js";

export default function VariableStatement(node: ts.VariableStatement, output: string[]): void {
    const declarations = node.declarationList.declarations;
    for (const decl of declarations) {
        dispatch(decl as ts.VariableDeclaration, output);
    }
}
