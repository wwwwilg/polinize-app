// As fotos dos produtos vêm do Unsplash (banco de imagens gratuito).
// Guardamos só o código de cada foto e montamos o endereço aqui,
// pedindo o tamanho certo para cada lugar (card pequeno ou tela de detalhe).
export function urlFoto(codigo, largura = 600) {
  return {
    uri: `https://images.unsplash.com/photo-${codigo}?w=${largura}&h=${largura}&fit=crop&auto=format&q=75`,
  };
}
