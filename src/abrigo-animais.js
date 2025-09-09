class AbrigoAnimais {
  // Inicializa os animais e seus dados
  constructor() {
    this.animais = {
      Rex: { tipo: "cão", brinquedos: ["RATO", "BOLA"] },
      Mimi: { tipo: "gato", brinquedos: ["BOLA", "LASER"] },
      Fofo: { tipo: "gato", brinquedos: ["BOLA", "RATO", "LASER"] },
      Zero: { tipo: "gato", brinquedos: ["RATO", "BOLA"] },
      Bola: { tipo: "cão", brinquedos: ["CAIXA", "NOVELO"] },
      Bebe: { tipo: "cão", brinquedos: ["LASER", "RATO", "BOLA"] },
      Loco: { tipo: "jabuti", brinquedos: ["SKATE", "RATO"] },
    };

    this.todosBrinquedos = [
      "RATO",
      "BOLA",
      "LASER",
      "CAIXA",
      "NOVELO",
      "SKATE",
    ];
    this.maxAnimaisPorPessoa = 3;
  }

  // Real verificador se a pessoa pode ou nao ficar com o animal
  atendeBrinquedos(
    brinquedosPessoa,
    brinquedosAnimal,
    tipoAnimal,
    contador,
    adotados
  ) {
    // If para o jabuti
    if (
      tipoAnimal === "jabuti" &&
      brinquedosAnimal.join() === "SKATE,RATO" &&
      contador > 0
    ) {
      return brinquedosAnimal.every((b) => brinquedosPessoa.includes(b));
    }

    // Verifica se há algum animal adotado com o brinquedo do gato
    if (tipoAnimal === "gato") {
      for (const adotado of adotados) {
        const brinquedosAdotado = this.animais[adotado].brinquedos;
        if (brinquedosAnimal.some((b) => brinquedosAdotado.includes(b))) {
          return false;
        }
      }
    }

    //Filtro para os brinquedos do animal
    const brinquedosFiltrados = brinquedosPessoa.filter((b) =>
      brinquedosAnimal.includes(b)
    );

    //Verifica se está na ordem
    let i = 0;
    for (const b of brinquedosFiltrados) {
      if (b === brinquedosAnimal[i]) i++;
      if (i === brinquedosAnimal.length) break;
    }

    return i === brinquedosAnimal.length;
  }

  // Função principal
  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, animaisOrdem) {
    // Normaliza todas as entradas
    const normToys = (s) =>
      s
        .split(",")
        .map((x) => x.trim().toUpperCase())
        .filter(Boolean);
    const normNames = (s) =>
      s
        .split(",")
        .map((x) => x.trim())
        .filter(Boolean);

    let listaBrinquedos1 = normToys(brinquedosPessoa1);
    let listaBrinquedos2 = normToys(brinquedosPessoa2);

    const mapaAnimais = Object.keys(this.animais).reduce(
      (acc, k) => ((acc[k.toLowerCase()] = k), acc),
      {}
    );
    let listaAnimais = normNames(animaisOrdem).map(
      (n) => mapaAnimais[n.toLowerCase()] ?? n
    );

    // Verifica se há animal inválido
    for (const animal of listaAnimais) {
      if (!this.animais.hasOwnProperty(animal)) {
        return { erro: "Animal inválido" };
      }
    }

    // Verifica duplicados de animais
    if (new Set(listaAnimais).size < listaAnimais.length) {
      return { erro: "Animal inválido" };
    }

    // Verifica brinquedos inválidos
    const todosBrinquedosEntrada = [...listaBrinquedos1, ...listaBrinquedos2];
    for (const brinquedo of todosBrinquedosEntrada) {
      if (!this.todosBrinquedos.includes(brinquedo)) {
        return { erro: "Brinquedo inválido" };
      }
    }

    // Verifica duplicados de brinquedos
    if (
      new Set(listaBrinquedos1).size < listaBrinquedos1.length ||
      new Set(listaBrinquedos2).size < listaBrinquedos2.length
    ) {
      return { erro: "Brinquedo inválido" };
    }
    let adotados = [];
    const resultado = { lista: [], erro: false };
    let a = 0,
      b = 0;

    //Começa o sistema de adoção na qual ele avalia se o animal pode ou nao ser adotado pelas 2 pessoas aplicando todas as regras ditas.
    for (const nomeAnimal of listaAnimais) {
      const animal = this.animais[nomeAnimal];
      const atende1 = this.atendeBrinquedos(
        listaBrinquedos1,
        animal.brinquedos,
        animal.tipo,
        a,
        adotados
      );
      const atende2 = this.atendeBrinquedos(
        listaBrinquedos2,
        animal.brinquedos,
        animal.tipo,
        b,
        adotados
      );

      let atribuido = null;
      // Com os testes feitos, avalia se ele vai ou fica
      if (atende1 && !atende2 && a < 3) {
        // Pessoa 1 atende e Pessoa 2 nao
        a++;
        atribuido = "pessoa 1";
        if (animal.tipo == "gato") {
          listaBrinquedos1 = listaBrinquedos1.filter(
            (b) => !animal.brinquedos.includes(b)
          );
        }
        adotados.push(nomeAnimal);
      } else if (!atende1 && atende2 && b < 3) {
        //Pessoa 2 atende e Pessoa 1 nao
        b++;
        atribuido = "pessoa 2";
        if (animal.tipo == "gato") {
          listaBrinquedos2 = listaBrinquedos2.filter(
            (b) => !animal.brinquedos.includes(b)
          );
        }
        adotados.push(nomeAnimal);
      } else atribuido = "abrigo"; // ninguem ou ambos atendem

      // Adiciona a lista
      resultado.lista.push(`${nomeAnimal} - ${atribuido}`);
    }
    // Printa em ordem alfabetica
    resultado.lista.sort();
    if (resultado.lista.length > 0) {
      return { lista: resultado.lista };
    } else {
      return { lista: [] };
    }
  }
}

export { AbrigoAnimais as AbrigoAnimais };
