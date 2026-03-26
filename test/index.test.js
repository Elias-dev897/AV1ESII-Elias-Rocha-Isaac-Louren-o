const { potencia, maiorValor, menorValor, raizQuadrada } = require('../index');

// Teste 1: potencia
test('potencia de 2 elevado a 3 deve ser 8', () => {
  expect(potencia(2, 3)).toBe(8);
});

// Teste 2: maiorValor
test('maiorValor entre 10 e 5 deve ser 10', () => {
  expect(maiorValor(10, 5)).toBe(10);
});

// Teste 3: menorValor
test('menorValor entre 10 e 5 deve ser 5', () => {
  expect(menorValor(10, 5)).toBe(5);
});

// Teste 4: raizQuadrada
test('raizQuadrada de 25 deve ser 5', () => {
  expect(raizQuadrada(25)).toBe(5);
});
