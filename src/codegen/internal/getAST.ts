import ts from "typescript";

export default function getAST(code: string, filename: string = "temp.ts"): ts.SourceFile {
    const sourceFile = ts.createSourceFile(
        filename,
        code,
        ts.ScriptTarget.ESNext,
        /* setParentNodes */ true,
        ts.ScriptKind.TS
    );
    return sourceFile;
}
