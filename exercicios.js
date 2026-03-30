function numerosPares(numeros2) {
  let pares = [];

  for (let i = 0; i < numeros2.length; i++) {
    if (numeros2[i] % 2 === 0) {
      pares.push(numeros2[i]);
    }
  }

  return pares;
}

export { numerosPares };