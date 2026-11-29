// Die eine Funktion aus Node, die scripts/notenbilder.ts braucht (das Projekt hat keine Node-Typen).
declare module "node:fs" {
  export function writeFileSync(path: URL, data: string): void;
}
