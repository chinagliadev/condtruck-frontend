import api from "./ApiAxios";

/**
 * Cadastra uma nova entrega.
 *
 * @param {Object} entrega - Dados da entrega a ser criada.
 * @param {number} entrega.moradorId - ID do morador destinatário.
 * @param {string} entrega.plataforma - Plataforma de origem (ex.: "MERCADO_LIVRE", "SHOPEE", "OUTROS").
 * @param {string} [entrega.descricao] - Descrição da encomenda (máx. 255 caracteres).
 * @returns {Promise<Object|undefined>} Entrega criada, ou `undefined` se `entrega` não for informada.
 * @throws {import("axios").AxiosError} Se a requisição falhar (ex.: dados inválidos, morador inexistente).
 */
export async function criarEntrega(entrega) {
  if (!entrega) return;

  const response = await api.post("/entrega", entrega);
  return response.data;
}

/**
 * Busca entregas de forma paginada, com filtros opcionais.
 * Aceita dois formatos de entrada:
 * - string: usada como termo de pesquisa;
 * - objeto: filtros combinados + página (ex.: FiltroTabela da tela de Entrega).
 *
 * Valores vazios são omitidos da URL.
 *
 * @param {string | { pesquisa?: string, bloco?: string, apartamento?: string, status?: string, page?: number }} [filtros]
 *        Termo de pesquisa ou objeto de filtros. `page` é 0-indexed, igual o Spring.
 *        `status` é o nome do enum StatusEntrega (ex.: "AGUARDANDO_RETIRADA", "ENTREGUE").
 * @returns {Promise<{ content: Object[], totalPages: number }>} Página de entregas (campos de paginação do Spring incluídos).
 * @throws {import("axios").AxiosError} Se a requisição falhar.
 */
export async function buscarEntregas(filtros) {

  const { pesquisa, bloco, apartamento, status, dataInicio, dataFim, page } =
    typeof filtros === "string" ? { pesquisa: filtros } : filtros ?? {};

  const response = await api.get("/entrega", {
    params: {
      termo: pesquisa || undefined,
      bloco: bloco || undefined,
      apartamento: apartamento || undefined,
      status: status || undefined,
      dataInicio: dataInicio || undefined,
      dataFim: dataFim || undefined,
      page: page ?? 0,
    },
  });

  return response.data;
}

/**
 * Exporta as entregas filtradas em um arquivo Excel (.xlsx).
 * Usa os mesmos filtros da listagem, mas sem paginação: traz tudo que bater com o filtro.
 *
 * Valores vazios são omitidos da URL. Sem data informada, o backend
 * considera o último ano até hoje.
 *
 * @param {{ pesquisa?: string, bloco?: string, apartamento?: string, status?: string, dataInicio?: string, dataFim?: string }} [filtros]
 *        Filtros do FiltroTabela. Datas no formato yyyy-MM-dd.
 * @returns {Promise<Blob>} Arquivo .xlsx pronto para download.
 * @throws {import("axios").AxiosError} Se a requisição falhar. O corpo do erro vem como Blob
 *         (por causa do responseType), então é preciso ler com `.text()` para pegar a mensagem.
 */
export async function exportarEntregas(filtros) {
  const { pesquisa, bloco, apartamento, status, dataInicio, dataFim } = filtros ?? {};

  const response = await api.get("/relatorio", {
    params: {
      pesquisa: pesquisa || undefined,
      bloco: bloco || undefined,
      apartamento: apartamento || undefined,
      status: status || undefined,
      dataInicio: dataInicio || undefined,
      dataFim: dataFim || undefined,
    },
    responseType: "blob",
  });

  return response.data;
}

/**
 * Busca uma entrega pelo ID.
 *
 * @param {number|string} id - ID da entrega.
 * @returns {Promise<Object|undefined>} Entrega encontrada, ou `undefined` se `id` não for informado.
 * @throws {import("axios").AxiosError} Se a requisição falhar (ex.: entrega não encontrada).
 */
export async function buscarEntregaPorId(id) {
  if (!id) return;

  const response = await api.get(`/entrega/${id}`);
  return response.data;
}

/**
 * Atualiza os dados de uma entrega existente.
 *
 * @param {number|string} id - ID da entrega a ser atualizada.
 * @param {Object} entrega - Novos dados da entrega.
 * @param {number} entrega.moradorId - ID do morador destinatário.
 * @param {string} entrega.plataforma - Plataforma de origem.
 * @param {string} [entrega.descricao] - Descrição da encomenda.
 * @returns {Promise<Object|undefined>} Entrega atualizada, ou `undefined` se `id` ou `entrega` não forem informados.
 * @throws {import("axios").AxiosError} Se a requisição falhar.
 */
export async function atualizarEntrega(id, entrega) {
  if (!id || !entrega) return;

  const response = await api.put(`/entrega/${id}`, entrega);
  return response.data;
}

/**
 * Registra a retirada de uma entrega por um morador.
 *
 * @param {number|string} id - ID da entrega a ser retirada.
 * @param {number|string} moradorId - ID do morador que está retirando a entrega.
 * @returns {Promise<Object|undefined>} Resposta da API, ou `undefined` se `id` ou `moradorId` não forem informados.
 * @throws {import("axios").AxiosError} Se a requisição falhar (ex.: entrega já retirada).
 */
export async function retirarEntrega(id, moradorId) {
  if (!id || !moradorId) return;

  const response = await api.patch(`/entrega/retirar/${id}`, { moradorId });
  return response.data;
}

export async function dashboardEntregas() {
  const response = await api.get(`/entrega/dashboard`);
  return response.data;
}

export async function ultimasMovimentacoes() {
  const response = await api.get(`/entrega/movimentacao`);
  return response.data;
}

export async function plataformaPorEntregas() {
  const response = await api.get(`/entrega/plataformas-entrega`);
  return response.data;
}

export async function entregasMes() {
  const response = await api.get(`/entrega/entrega-por-mes`);
  return response.data;
}

export const entregasPorDia = async () => {
  const response = await api.get("/entrega/entrega-por-dia");
  return response.data;
}

export const entregasParadasHaMaisTempo = async () => {
  const response = await api.get("/entrega/entrega-parada-por-mais-tempo");
  return response.data;
}