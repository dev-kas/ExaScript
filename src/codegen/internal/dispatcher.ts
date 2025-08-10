import ts from "typescript"
import FunctionDeclaration from "@codegen/internal/FunctionDeclaration.js"
import VariableStatement from "@codegen/internal/VariableStatement.js"
import VariableDeclaration from "@codegen/internal/VariableDeclaration.js"
import BinaryExpression from "@codegen/internal/BinaryExpression.js"
import CallExpression from "@codegen/internal/CallExpression.js"
import NumericLiteral from "@codegen/internal/NumericLiteral.js"
import Identifier from "@codegen/internal/Identifier.js"
import ReturnStatement from "@codegen/internal/ReturnStatement.js"
import StringLiteral from "@codegen/internal/StringLiteral.js"
import ExpressionStatement from "@codegen/internal/ExpressionStatement.js"

export default function dispatch(node: ts.Node, output: string[]): void {
    switch (node.kind) {
        case ts.SyntaxKind.FunctionDeclaration: FunctionDeclaration(node as ts.FunctionDeclaration, output); break;
        case ts.SyntaxKind.VariableStatement: VariableStatement(node as ts.VariableStatement, output); break;
        case ts.SyntaxKind.VariableDeclaration: VariableDeclaration(node as ts.VariableDeclaration, output); break;
        case ts.SyntaxKind.BinaryExpression: BinaryExpression(node as ts.BinaryExpression, output); break;
        case ts.SyntaxKind.CallExpression: CallExpression(node as ts.CallExpression, output); break;
        case ts.SyntaxKind.NumericLiteral: NumericLiteral(node as ts.NumericLiteral, output); break;
        case ts.SyntaxKind.Identifier: Identifier(node as ts.Identifier, output); break;
        case ts.SyntaxKind.ReturnStatement: ReturnStatement(node as ts.ReturnStatement, output); break;
        case ts.SyntaxKind.StringLiteral: StringLiteral(node as ts.StringLiteral, output); break;
        case ts.SyntaxKind.ExpressionStatement: ExpressionStatement(node as ts.ExpressionStatement, output); break;
        default:
            console.error(node);
            throw new Error(`Not implemented: ${ts.SyntaxKind[node.kind]} (${node.kind}) at ${node.pos}:${node.end}`);
    }
}