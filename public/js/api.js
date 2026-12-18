// API da própria aplicação. Nenhum segredo ou URL de banco deve chegar ao navegador.
const TOKEN_KEY = 'adotapet.accessToken';

export class ApiError extends Error {
  constructor(message, status, details = []) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
  }
}
export function saveToken(token) {
  try {
    if (typeof token === 'string' && token) sessionStorage.setItem(TOKEN_KEY, token);
    else sessionStorage.removeItem(TOKEN_KEY);
  } catch { /* O cookie de sessão continua sendo utilizado. */ }
}
export function getToken() {
  try {
    const token = sessionStorage.getItem(TOKEN_KEY);
    if (!token) return null;
    const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
    if (!Number.isFinite(payload.exp) || payload.exp * 1000 <= Date.now()) {
      saveToken(null);
      return null;
    }
    return token;
  } catch {
    saveToken(null);
    return null;
  }
}
export async function api(path, { method = 'GET', body, signal } = {}) {
  // Somente caminhos da API no mesmo domínio recebem credenciais.
  if (!path.startsWith('/') || path.startsWith('//') || path.includes('\\')) throw new Error('Rota inválida.');
  const headers = { Accept: 'application/json' };
  const token = getToken();
  if (token) headers.Authorization = 'Bearer ' + token;
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  const controller = new AbortController();
  const abort = () => controller.abort();
  if (signal?.aborted) abort();
  signal?.addEventListener('abort', abort, { once: true });
  const timer = setTimeout(abort, 20000);
  try {
    const response = await fetch(path, {
      method, headers, credentials: 'same-origin', cache: 'no-store',
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: controller.signal
    });
    const isJson = (response.headers.get('content-type') || '').includes('application/json');
    const data = isJson ? await response.json() : null;
    if (!response.ok) {
      const message = data?.mensagem || data?.message || data?.erro ||
        (response.status === 403 ? 'Você não tem permissão para realizar esta ação.' : 'Não foi possível concluir a operação.');
      throw new ApiError(typeof message === 'string' ? message : 'Não foi possível concluir a operação.', response.status, Array.isArray(data?.erros) ? data.erros : []);
    }
    if (!isJson) throw new ApiError('A API retornou uma resposta inesperada.', response.status);
    return data;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    if (error.name === 'AbortError' && signal?.aborted) throw error;
    throw new ApiError(error.name === 'AbortError' ? 'A conexão demorou demais. Tente novamente.' : 'Não foi possível conectar ao servidor. Verifique a conexão e tente novamente.', 0);
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', abort);
  }
}
export async function session() {
  try {
    return await api('/api/sessao');
  } catch (error) {
    if (error.status === 401 || (error.status === 404 && ['Nenhum usuário autenticado.', 'Usuário não encontrado.'].includes(error.message))) {
      saveToken(null);
      return null;
    }
    throw error;
  }
}
export const idOf = item => {
  const id = item?.id ?? item?._id;
  return typeof id === 'string' && id ? id : null;
};
export function returnTo(fallback = '/minha-conta') {
  const value = new URLSearchParams(location.search).get('next');
  if (!value) return fallback;
  try {
    const parsed = new URL(value, location.origin);
    if (parsed.origin === location.origin && ['/animais','/abrigos','/minha-conta','/conta','/'].includes(parsed.pathname)) return parsed.pathname + parsed.search;
  } catch { /* destino inválido */ }
  return fallback;
}
export const loginLink = next => '/login?next=' + encodeURIComponent(next);
