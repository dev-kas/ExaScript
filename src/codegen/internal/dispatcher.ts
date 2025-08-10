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
import IfStatement from "@codegen/internal/IfStatement.js"
import Block from "@codegen/internal/Block.js"
import { ScopeManager } from "@codegen/internal/scopeManager.js";

export default function dispatch(node: ts.Node, ...others: [string[], ScopeManager]): void {
    switch (node.kind) {
        case ts.SyntaxKind.FunctionDeclaration: FunctionDeclaration(node as ts.FunctionDeclaration, ...others); break;
        case ts.SyntaxKind.VariableStatement: VariableStatement(node as ts.VariableStatement, ...others); break;
        case ts.SyntaxKind.VariableDeclaration: VariableDeclaration(node as ts.VariableDeclaration, ...others); break;
        case ts.SyntaxKind.BinaryExpression: BinaryExpression(node as ts.BinaryExpression, ...others); break;
        case ts.SyntaxKind.CallExpression: CallExpression(node as ts.CallExpression, ...others); break;
        case ts.SyntaxKind.NumericLiteral: NumericLiteral(node as ts.NumericLiteral, ...others); break;
        case ts.SyntaxKind.Identifier: Identifier(node as ts.Identifier, ...others); break;
        case ts.SyntaxKind.ReturnStatement: ReturnStatement(node as ts.ReturnStatement, ...others); break;
        case ts.SyntaxKind.StringLiteral: StringLiteral(node as ts.StringLiteral, ...others); break;
        case ts.SyntaxKind.ExpressionStatement: ExpressionStatement(node as ts.ExpressionStatement, ...others); break;
        case ts.SyntaxKind.IfStatement: IfStatement(node as ts.IfStatement, ...others); break;
        case ts.SyntaxKind.Block: Block(node as ts.Block, ...others); break;
        default:
            console.error(node);
            throw new Error(`Not implemented: ${ts.SyntaxKind[node.kind]} (${node.kind}) at ${node.pos}:${node.end}`);
    }
}