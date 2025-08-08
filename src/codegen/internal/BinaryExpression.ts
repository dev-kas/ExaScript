import ts from "typescript";
import dispatch from "./dispatcher.js";

export default function BinaryExpression(node: ts.BinaryExpression, output: string[]): void {
    dispatch(node.left, output);
    output.push("    sub rsp, 4");
    output.push("    mov [rsp], eax");
    dispatch(node.right, output);
    output.push("    mov ebx, [rsp]");
    output.push("    add rsp, 4");

    switch (node.operatorToken.kind) {
        case ts.SyntaxKind.PlusToken:
            output.push("    add eax, ebx");
            break;
        case ts.SyntaxKind.MinusToken:
            output.push("    sub eax, ebx");
            break;
        case ts.SyntaxKind.AsteriskToken:
            output.push("    imul eax, ebx");
            break;
        case ts.SyntaxKind.SlashToken:
            output.push("    div ebx");
            break;
        default:
            throw new Error("BinaryExpression: operator not implemented");
    }
}
