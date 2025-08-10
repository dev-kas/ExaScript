export type VariableKind = 'param' | 'let';
export interface VariableInfo {
    offset: number; // [rbp - offset]
    kind: VariableKind;
}

export class ScopeManager {
    private scopeStack: Map<string, VariableInfo>[] = [];
    private totalStackOffset = 0;

    constructor() {
        this.enterScope();
    }

    enterScope(): void {
        this.scopeStack.push(new Map<string, VariableInfo>());
    }

    exitScope(): void {
        const exitedScope = this.scopeStack.pop();
        if (!exitedScope) {
            throw new Error("Cannot exit the global scope");
        }

        this.totalStackOffset -= exitedScope.size * 8;
    }

    declareVariable(name: string, kind: VariableKind): VariableInfo {
        const currentScope = this.scopeStack[this.scopeStack.length - 1]!;
        if (currentScope.has(name)) {
            throw new Error(`Identifier ${name} has already been declared.`);
        }

        this.totalStackOffset += 8;
        const info: VariableInfo = {
            offset: this.totalStackOffset,
            kind,
        };
        currentScope.set(name, info);
        return info;
    }

    lookupVariable(name: string): VariableInfo | undefined {
        for (let i = this.scopeStack.length - 1; i >= 0; i--) {
            const scope = this.scopeStack[i]!;
            if (scope.has(name)) {
                return scope.get(name)!; // found
            }
        }
        return undefined; // not found
    }
}
