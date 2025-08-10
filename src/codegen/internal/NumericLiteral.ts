import ts from "typescript";

export default function NumericLiteral(node: ts.NumericLiteral, output: string[]): void {
    output.push(`    mov rax, ${node.text}`);
}