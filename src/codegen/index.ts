import getAST from "@codegen/internal/getAST.js"
import internalGenerate from "@codegen/internal/generate.js"

export function generate(source: string): string {
    // this function takes the source code
    // parses it into an ast
    // passes the ast to the internal generate function
    // returns the generated assembly code as string
    const ast = getAST(source)
    return internalGenerate(ast)
}