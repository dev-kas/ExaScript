import ts from "typescript";
import dispatch from "@codegen/internal/dispatcher.js";
import { ScopeManager } from "@codegen/internal/scopeManager.js";

export default function BinaryExpression(node: ts.BinaryExpression, output: string[], scopeManager: ScopeManager): void {
    dispatch(node.left, output, scopeManager);
    output.push("    push rax");
    dispatch(node.right, output, scopeManager);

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
        case ts.SyntaxKind.EqualsEqualsToken:
        case ts.SyntaxKind.EqualsEqualsEqualsToken:
            // ExaScript has `==` and `===` as same. no JS quirks.
            output.push("    cmp rax, [rsp]");
            output.push("    sete al");
            output.push("    movzx rax, al");
            break;
        case ts.SyntaxKind.ExclamationEqualsToken:
        case ts.SyntaxKind.ExclamationEqualsEqualsToken:
            // ExaScript has `!=` and `!==` as same. no JS quirks.
            output.push("    cmp rax, [rsp]");
            output.push("    setne al");
            output.push("    movzx rax, al");
            break;
        case ts.SyntaxKind.LessThanToken:
            // rax is RHS and [rsp] is LHS. LHS < RHS.
            // => rax < [rsp]
            output.push("    mov rbx, rax"); // rbx = rax => rbx = RHS
            output.push("    pop rax"); // rax = [rsp] => rax = LHS
            output.push("    cmp rax, rbx");
            output.push("    setl al");
            output.push("    movzx rax, al");
            return;
        case ts.SyntaxKind.GreaterThanToken:
            // rax is RHS and [rsp] is LHS. LHS > RHS.
            // => rax > [rsp]
            output.push("    mov rbx, rax"); // rbx = rax => rbx = RHS
            output.push("    pop rax"); // rax = [rsp] => rax = LHS
            output.push("    cmp rax, rbx");
            output.push("    setg al");
            output.push("    movzx rax, al");
            return;
        case ts.SyntaxKind.LessThanEqualsToken:
            // rax is RHS and [rsp] is LHS. LHS <= RHS.
            // => rax <= [rsp]
            output.push("    mov rbx, rax"); // rbx = rax => rbx = RHS
            output.push("    pop rax"); // rax = [rsp] => rax = LHS
            output.push("    cmp rax, rbx");
            output.push("    setle al");
            output.push("    movzx rax, al");
            return;
        case ts.SyntaxKind.GreaterThanEqualsToken:
            // rax is RHS and [rsp] is LHS. LHS >= RHS.
            // => rax >= [rsp]
            output.push("    mov rbx, rax"); // rbx = rax => rbx = RHS
            output.push("    pop rax"); // rax = [rsp] => rax = LHS
            output.push("    cmp rax, rbx");
            output.push("    setge al");
            output.push("    movzx rax, al");
            return;
        default:
            throw new Error("BinaryExpression: operator not implemented");
    }

    // for fall-through cases (+, *), clean up the stack
    output.push("    add rsp, 8");
}
