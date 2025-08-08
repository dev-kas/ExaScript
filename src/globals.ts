declare const __VERSION__: string;

const exa: any = {};

exa.name = "ExaScript";
exa.version = __VERSION__;
exa.ident = `${exa.name}: (${process.platform}) ${exa.version}`;


globalThis.exa = exa;
