import { Platform } from 'react-native';

// Paleta de cores do Polinize, inspirada em mel, cera e pólen.
// Centralizar aqui evita repetir códigos de cor em cada tela.
export const cores = {
  tinta: '#2B2118', // marrom quase preto: textos fortes e botões principais
  mel: '#E3A23B', // cor da marca
  melEscuro: '#B97A1C',
  melClaro: '#FBEBCD',
  fundo: '#FBF7EF', // creme, cor de cera
  superficie: '#FFFFFF',
  texto: '#2B2118',
  textoSuave: '#8A7F72',
  borda: '#EFE6D8',
  folha: '#4F6B45', // verde para detalhes de plantas
  erro: '#B4432F',
  erroClaro: '#F8E3DE',
  branco: '#FFFFFF',
  placeholderImagem: '#F1EADF', // cor de fundo enquanto a foto carrega
};

// Fonte com serifa (já vem no celular, não precisa instalar nada)
// usada nos títulos para dar um ar mais elegante.
export const fonteTitulo = Platform.select({ ios: 'Georgia', android: 'serif', default: 'serif' });
