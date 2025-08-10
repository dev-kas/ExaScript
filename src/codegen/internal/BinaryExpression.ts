import ts from "typescript";
import dispatch from "@codegen/internal/dispatcher.js";

export default function BinaryExpression(node: ts.BinaryExpression, output: string[]): void {
    dispatch(node.left, output);
    output.push("    push rax");
    dispatch(node.right, output);

    switch (node.operatorToken.kind) {
        case ts.SyntaxKind.PlusToken:
            output.push("    add rax, [rsp]");  // rax = LHS + RHS
            break;
        case ts.SyntaxKind.MinusToken:
            output.push("    mov rbx, rax");    // rbx = RHS
            output.push("    pop rax");         // rax = LHS
            output.push("    sub rax, rbx");    // rax = LHS - RHS
            return; // exit early
        case ts.SyntaxKind.AsteriskToken:
            output.push("    imul rax, [rsp]"); // rax = LHS * RHS
            break;
        case ts.SyntaxKind.SlashToken:
            output.push("    mov rbx, rax");    // rbx = divisor (RHS)
            output.push("    pop rax");         // rax = dividend (LHS)
            output.push("    cqo");             // sign-extend rax to rdx:rax
            output.push("    idiv rbx");        // rax = quotient, rdx = remainder
            return; // exit early
        default:
            throw new Error("BinaryExpression: operator not implemented");
    }

    // for fall-through cases (+, *), clean up the stack
    output.push("    add rsp, 8");
}
