import api from "./ApiAxios"

/**
 * Busca moradores de forma paginada, com filtros opcionais.
 * Aceita dois formatos de entrada:
 * - string: usada como termo de pesquisa (ex.: combobox do EntregaForm);
 * - objeto: filtros combinados + página (ex.: FiltroTabela da tela de Moradores).
 *
 * Valores vazios são omitidos da URL.
 *
 * @param {string | { pesquisa?: string, bloco?: string, apartamento?: string, page?: number }} [filtros]
 *        Termo de pesquisa ou objeto de filtros. `page` é 0-indexed, igual o Spring.
 * @returns {Promise<{ content: Object[], totalPages: number }>} Página de moradores (campos de paginação do Spring incluídos).
 * @throws {import("axios").AxiosError} Se a requisição falhar.
 */
export async function buscarMorador(filtros) {
  const { pesquisa, bloco, apartamento, page } =
    typeof filtros === "string" ? { pesquisa: filtros } : filtros ?? {};

  const response = await api.get("/morador", {
    params: {
      termo: pesquisa || undefined,
      bloco: bloco || undefined,
      apartamento: apartamento || undefined,
      page: page ?? 0,
    },
  });

  return response.data;
}

/**
 * Cadastra um novo morador.
 *
 * @param {Object} morador - Dados do morador a ser criado.
 * @returns {Promise<Object|undefined>} Morador criado, ou `undefined` se `morador` não for informado.
 * @throws {import("axios").AxiosError} Se a requisição falhar (ex.: CPF já cadastrado).
 */
export async function criarMorador(morador) {
  if(!morador) return;
  const response = await api.post('/morador', morador);
  return response.data;
}

/**
 * Atualiza os dados de um morador existente.
 *
 * @param {number|string} id - ID do morador.
 * @param {Object} morador - Novos dados do morador.
 * @returns {Promise<Object|undefined>} Morador atualizado, ou `undefined` se `id` ou `morador` não forem informados.
 * @throws {import("axios").AxiosError} Se a requisição falhar.
 */
export async function atualizarMorador(id, morador) {
  if(!id || !morador) return;
  const response = await api.put(`/morador/${id}`, morador);
  return response.data;
}

/**
 * Busca um morador pelo ID.
 *
 * @param {number|string} id - ID do morador.
 * @returns {Promise<Object|undefined>} Morador encontrado, ou `undefined` se `id` não for informado.
 * @throws {import("axios").AxiosError} Se a requisição falhar (ex.: morador não encontrado).
 */
export async function buscarMoradorPorId(id) {
  if(!id) return;
  const response = await api.get(`morador/${id}`);
  return response.data; 
}

/**
 * Remove um morador alterando o status dele (remoção lógica).
 *
 * @param {number|string} id - ID do morador a ser removido.
 * @returns {Promise<Object|undefined>} Resposta da API, ou `undefined` se `id` não for informado.
 * @throws {import("axios").AxiosError} Se a requisição falhar.
 */
export async function remover(id) {
  if(!id) return;
  const response = await api.patch(`morador/${id}/status`);
  return response.data;
}

/**
 * Busca as entregas de um morador, com pesquisa opcional.
 *
 * @param {number|string} id - ID do morador.
 * @param {string} [termo] - Texto para filtrar por descrição, plataforma ou quem recebeu.
 * @returns {Promise<Object|undefined>} Morador com a página de entregas, ou `undefined` se `id` não for informado.
 * @throws {import("axios").AxiosError} Se a requisição falhar.
 */
export async function buscarEntregaPorMorador(id, termo) {
  if(!id )return;

  const response = await api.get(`/morador/${id}/entregas`, { params: { termo } })
  return response.data
}

/**
 * Busca a lista de blocos disponíveis (sem repetição), usada no filtro da tabela.
 *
 * @returns {Promise<{ bloco: string }[]>} Lista de blocos.
 * @throws {import("axios").AxiosError} Se a requisição falhar.
 */
export async function buscarBloco() {
  const response = await api.get("/morador/blocos");
  return response.data;
}