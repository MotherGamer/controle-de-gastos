const obterElemento = (id) => document.getElementById(id);
export const formataMoeda = (valor) => valor.toFixed(2).replace(".", ",");

export const valorNegativo = (valor) => valor < 0;

export const atualizarInterface = (dadosParaInterface) => {
  dadosParaInterface.forEach(({ id, texto }) => {
    const elemento = obterElemento(id);
    if (elemento) {
      elemento.textContent = texto;
    }
  });
};

export const prepararDadosParaInterface = (categorias) => {
  return categorias.map((categoria) => {
    return {
      id: categoria.nome,
      texto: `${categoria.nome}: R$ ${categoria.valor
        .toFixed(2)
        .replace(".", ",")}`,
    };
  });
};
