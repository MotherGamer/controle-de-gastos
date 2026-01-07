import { Categoria, ListaGastosPorCategoria } from "./classes.js";
import {
  valorNegativo,
  atualizarInterface,
  prepararDadosParaInterface,
  formataMoeda,
} from "./utils.js";

const gastosPorCategoria = new ListaGastosPorCategoria(
  new Categoria("Alimentacao", 0),
  new Categoria("Transporte", 0),
  new Categoria("Lazer", 0),
  new Categoria("Outros", 0)
);

const formulario = document.querySelector("form");
formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const valorInformado = formulario.elements.valor.value;
  const categoriaInformada = formulario.elements.categoria.value;

  if (valorNegativo(valorInformado)) {
    alert("Valor inválido. O valor nao pode ser negativo.");
    return;
  }

  const categoria =
    gastosPorCategoria.obterCategoriaPorNome(categoriaInformada);
  categoria.adicionarValor(valorInformado);

  const dadosParaInterface = prepararDadosParaInterface(
    gastosPorCategoria.categorias
  );

  dadosParaInterface.push({
    id: "Total",
    texto: `Total: R$ ${formataMoeda(gastosPorCategoria.obterTotal())}`,
  });

  atualizarInterface(dadosParaInterface);
  formulario.reset();
});
