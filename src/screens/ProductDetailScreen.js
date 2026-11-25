import { Alert, Image, ScrollView, StyleSheet, Text, View } from 'react-native';

import CustomButton from '../components/CustomButton';
import ScreenHeader from '../components/ScreenHeader';
import { categoriasMicro } from '../data/produtos';
import { cores, fonteTitulo } from '../theme/cores';
import { formatarPreco } from '../utils/formatarPreco';
import { urlFoto } from '../utils/fotos';

// Tela 3: Detalhe do item
export default function ProductDetailScreen({ produto, onVoltar }) {
  const categoria = categoriasMicro.find((micro) => micro.id === produto.microId);

  function comprar() {
    Alert.alert('Item comprado!', `${produto.nome} foi adicionado ao seu pedido por ${formatarPreco(produto.preco)}.`, [
      { text: 'Continuar comprando', onPress: onVoltar },
      { text: 'OK' },
    ]);
  }

  return (
    <View style={styles.tela}>
      <ScreenHeader titulo="Detalhes" onVoltar={onVoltar} />

      {/* Só o conteúdo rola; o botão Comprar fica fora do ScrollView, sempre visível */}
      <ScrollView contentContainerStyle={styles.conteudo}>
        <View style={styles.moldura}>
          <Image source={urlFoto(produto.foto, 900)} style={styles.imagem} />
        </View>

        <View style={styles.info}>
          <View style={styles.linhaEtiquetas}>
            {categoria && <Text style={styles.etiqueta}>{categoria.nome}</Text>}
            {produto.emPromocao && <Text style={[styles.etiqueta, styles.etiquetaPromo]}>Promoção</Text>}
          </View>

          <Text style={styles.nome}>{produto.nome}</Text>
          <Text style={styles.descricao}>{produto.descricao}</Text>
          <Text style={styles.credito}>Foto: {produto.credito} / Unsplash</Text>
        </View>
      </ScrollView>

      <View style={styles.rodape}>
        <View>
          {produto.emPromocao && <Text style={styles.precoAntigo}>{formatarPreco(produto.precoAntigo)}</Text>}
          <Text style={[styles.preco, produto.emPromocao && styles.precoPromo]}>{formatarPreco(produto.preco)}</Text>
        </View>
        <CustomButton titulo="Comprar" icone="bag-handle-outline" onPress={comprar} style={styles.botao} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  conteudo: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  moldura: {
    borderRadius: 28,
    overflow: 'hidden',
    backgroundColor: cores.placeholderImagem,
  },
  imagem: {
    width: '100%',
    aspectRatio: 1,
  },
  info: {
    marginTop: 20,
  },
  linhaEtiquetas: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  etiqueta: {
    fontSize: 12,
    fontWeight: '700',
    color: cores.tinta,
    backgroundColor: cores.superficie,
    borderWidth: 1,
    borderColor: cores.borda,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 12,
    overflow: 'hidden',
    marginRight: 8,
  },
  etiquetaPromo: {
    color: cores.tinta,
    backgroundColor: cores.mel,
    borderColor: cores.mel,
  },
  nome: {
    fontFamily: fonteTitulo,
    fontSize: 30,
    color: cores.texto,
    marginTop: 12,
  },
  descricao: {
    fontSize: 16,
    lineHeight: 25,
    color: cores.textoSuave,
    marginTop: 10,
  },
  credito: {
    fontSize: 12,
    color: cores.textoSuave,
    marginTop: 16,
    fontStyle: 'italic',
  },
  rodape: {
    // Preço à esquerda e botão à direita, alinhados ao centro na vertical
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    backgroundColor: cores.superficie,
    borderTopWidth: 1,
    borderTopColor: cores.borda,
  },
  precoAntigo: {
    fontSize: 13,
    color: cores.textoSuave,
    textDecorationLine: 'line-through',
  },
  preco: {
    fontSize: 24,
    fontWeight: '800',
    color: cores.tinta,
  },
  precoPromo: {
    color: cores.melEscuro,
  },
  botao: {
    flex: 1,
    marginLeft: 20,
  },
});
