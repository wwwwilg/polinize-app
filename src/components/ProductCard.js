import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { cores } from '../theme/cores';
import { formatarPreco } from '../utils/formatarPreco';
import { urlFoto } from '../utils/fotos';

// Card de produto da grade da Home.
// Não tem nenhum dado fixo: recebe o objeto "produto" e a função "onPress" por props.
export default function ProductCard({ produto, onPress }) {
  return (
    <Pressable style={({ pressed }) => [styles.card, pressed && styles.pressionado]} onPress={onPress}>
      <View style={styles.moldura}>
        <Image source={urlFoto(produto.foto, 400)} style={styles.imagem} />
        {produto.emPromocao && (
          <View style={styles.selo}>
            <Text style={styles.seloTexto}>Promoção</Text>
          </View>
        )}
      </View>

      <View style={styles.info}>
        <Text style={styles.nome} numberOfLines={2}>
          {produto.nome}
        </Text>

        {/* Preço atual e, se houver promoção, o preço antigo riscado ao lado */}
        <View style={styles.linhaPreco}>
          <Text style={[styles.preco, produto.emPromocao && styles.precoPromocao]}>{formatarPreco(produto.preco)}</Text>
          {produto.emPromocao && <Text style={styles.precoAntigo}>{formatarPreco(produto.precoAntigo)}</Text>}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    // 48% de largura: dois cards por linha, sobrando espaço entre eles
    width: '48%',
    marginBottom: 18,
  },
  pressionado: {
    opacity: 0.85,
  },
  moldura: {
    borderRadius: 22,
    overflow: 'hidden',
    backgroundColor: cores.placeholderImagem, // aparece enquanto a foto carrega
  },
  imagem: {
    width: '100%',
    aspectRatio: 1, // imagem sempre quadrada, qualquer que seja a largura da tela
  },
  selo: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: cores.mel,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  seloTexto: {
    color: cores.tinta,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  info: {
    paddingTop: 10,
    paddingHorizontal: 4,
  },
  nome: {
    fontSize: 15,
    fontWeight: '600',
    color: cores.texto,
    minHeight: 38, // mantém os cards da mesma linha com a mesma altura
  },
  linhaPreco: {
    flexDirection: 'row',
    alignItems: 'baseline',
    flexWrap: 'wrap',
    marginTop: 4,
  },
  preco: {
    fontSize: 16,
    fontWeight: '800',
    color: cores.tinta,
    marginRight: 6,
  },
  precoPromocao: {
    color: cores.melEscuro,
  },
  precoAntigo: {
    fontSize: 12,
    color: cores.textoSuave,
    textDecorationLine: 'line-through',
  },
});
