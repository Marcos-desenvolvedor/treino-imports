import { soma } from "./utils/soma.js";

console.log(soma(4, 3));

import multiplicar from "./utils/mult.js";

console.log(multiplicar(3, 5));

import { somar, subtrair, dividir } from "./utils/calculos.js";

console.log(somar(2, 6));
console.log(subtrair(3, 9));
console.log(dividir(3, 5));

import { ValidarIdade as chickIdade } from "./utils/validar.js";

console.log(chickIdade(23));

import * as utils from "./utils/importsMultiplos.js";

console.log(utils.FormatarNome("Marcos"));
console.log(utils.gerarNumero());
console.log(utils.minusculo("elfaeflnpefmp"));

import { criarUser, listaUsaurios } from "./utils/person.js";

console.log(criarUser("lucas"));
console.log(listaUsaurios());
