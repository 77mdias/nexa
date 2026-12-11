import { test } from "node:test";
import assert from "node:assert/strict";
import { pinProgress, scrollProgress } from "./progress.ts";

test("scrollProgress vai de 0 a 1 e trava nas pontas", () => {
  assert.equal(scrollProgress(0, 1000), 0);
  assert.equal(scrollProgress(500, 1000), 0.5);
  assert.equal(scrollProgress(1200, 1000), 1); // rolagem elástica do iOS passa do fim
  assert.equal(scrollProgress(-40, 1000), 0);
  assert.equal(scrollProgress(0, 0), 1); // página mais curta que a tela
});

test("pinProgress acompanha a seção presa", () => {
  // seção de 2900px numa tela de 900px: 2000px de trilho
  assert.equal(pinProgress(100, 2900, 900), 0); // ainda não chegou ao topo
  assert.equal(pinProgress(0, 2900, 900), 0);
  assert.equal(pinProgress(-1000, 2900, 900), 0.5);
  assert.equal(pinProgress(-2000, 2900, 900), 1);
  assert.equal(pinProgress(-2500, 2900, 900), 1); // já soltou
  assert.equal(pinProgress(-10, 800, 900), 0); // seção menor que a tela não prende
});
