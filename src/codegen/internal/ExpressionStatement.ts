import ts from "typescript";
import dispatch from "@codegen/internal/dispatcher.js";

export default function ExpressionStatement(node: ts.ExpressionStatement, output: string[]): void {
    dispatch(node.expression, output);
}
