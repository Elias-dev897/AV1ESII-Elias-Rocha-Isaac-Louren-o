// Função 1: Retorna o resultado de uma potência entre dois números
function potencia(base, expoente) {
  return Math.pow(base, expoente);
}

// Função 2: Retorna o maior valor de dois números
function maiorValor(a, b) {
  return Math.max(a, b);
}

// Função 3: Retorna o menor valor de dois números
function menorValor(a, b) {
  return Math.min(a, b);
}

// Função 4: Retorna a raiz quadrada de um número
function raizQuadrada(numero) {
  return Math.sqrt(numero);
}

module.exports = { potencia, maiorValor, menorValor, raizQuadrada };
