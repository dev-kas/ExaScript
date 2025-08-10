import ts from "typescript";
import dispatch from "@codegen/internal/dispatcher.js";

export default function BinaryExpression(node: ts.BinaryExpression, output: string[]): void {
    dispatch(node.left, output);
    output.push("    push rax");
    dispatch(node.right, output);
    output.push("    pop rbx");

    switch (node.operatorToken.kind) {
        case ts.SyntaxKind.PlusToken:
            output.push("    add rax, rbx");
            break;
        case ts.SyntaxKind.MinusToken:
            output.push("    sub rax, rbx");
            break;
        case ts.SyntaxKind.AsteriskToken:
            output.push("    imul rax, rbx");
            break;
        case ts.SyntaxKind.SlashToken:
            output.push("    cqo");
            output.push("    idiv rbx");
            break;
        default:
            throw new Error("BinaryExpression: operator not implemented");
    }
}
