import ts from "typescript";

export default function BinaryExpression(node: ts.BinaryExpression, output: string[]): void {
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
