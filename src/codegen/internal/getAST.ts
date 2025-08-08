import ts from "typescript"

export default function getAST(code: string, filename: string = "temp.ts"): ts.SourceFile {
    return ts.createSourceFile(
        filename,
        code,
        ts.ScriptTarget.ESNext,
        /* setParentNodes */ true,
        ts.ScriptKind.TS
    )
}
