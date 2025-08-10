class Counter {
    #count: number;
    constructor(start = 0) {
        this.#count = start;
    }

    increment() {
        return this.#count++;
    }

    decrement() {
        return this.#count--;
    }

    reset() {
        this.#count = 0;
        return 0;
    }

    get value() {
        return this.#count;
    }
}

export const variableIdMap = new Map<string, number>();
export const stringLiterals = new Map<string, string>();
export const ifCounter = new Counter();
export const argumentRegisters = ["rdi", "rsi", "rdx", "rcx", "r8", "r9"];
