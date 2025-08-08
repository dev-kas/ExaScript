import ts from "typescript"
import FunctionDeclaration from "@codegen/internal/FunctionDeclaration.js"
import VariableStatement from "@codegen/internal/VariableStatement.js"
import VariableDeclaration from "@codegen/internal/VariableDeclaration.js"
import BinaryExpression from "@codegen/internal/BinaryExpression.js"

export default function dispatch(node: ts.Node, output: string[]): void {
    switch (node.kind) {
        case ts.SyntaxKind.FunctionDeclaration: FunctionDeclaration(node as ts.FunctionDeclaration, output); break;
        case ts.SyntaxKind.VariableStatement: VariableStatement(node as ts.VariableStatement, output); break;
        case ts.SyntaxKind.VariableDeclaration: VariableDeclaration(node as ts.VariableDeclaration, output); break;
        case ts.SyntaxKind.BinaryExpression: BinaryExpression(node as ts.BinaryExpression, output); break;
        default:
            output.push(`; NOT IMPLEMENTED: ${ts.SyntaxKind[node.kind]} (${node.kind})`)
            break;
    }
}