import axios from 'axios';

// Instância do axios com a URL base da API pública JSONPlaceholder.
// Assim, nas telas basta chamar api.get('/posts') em vez da URL inteira.
export const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000, // 10 segundos; depois disso a requisição falha
});

// Monta uma mensagem amigável a partir do erro do axios.
export function mensagemDeErro(erro) {
  if (erro.response) {
    // O servidor respondeu, mas com status de erro (404, 500...)
    if (erro.response.status === 404) {
      return 'Não encontramos o que você procurava (erro 404).';
    }
    if (erro.response.status >= 500) {
      return `O servidor está com problemas (erro ${erro.response.status}). Tente mais tarde.`;
    }
    return `Algo deu errado (erro ${erro.response.status}).`;
  }
  if (erro.code === 'ECONNABORTED') {
    return 'A conexão demorou demais. Verifique sua internet e tente de novo.';
  }
  // Sem resposta nenhuma: normalmente é falta de internet
  return 'Sem conexão com a internet. Verifique sua rede e tente novamente.';
}
