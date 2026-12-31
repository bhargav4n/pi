import { readdir } from "fs/promises";
import { resolve } from "path";

const folder = resolve("workspace");
const res = await readdir(folder);

console.log(folder);
console.log(res);