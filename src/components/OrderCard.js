import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { cores } from '../theme/cores';
import { formatarPreco } from '../utils/formatarPreco';

// Item da lista de encomendas (dados que vêm da API ou do cadastro).
// Props: encomenda, onEditar, onExcluir
export default function OrderCard({ encomenda, onEditar, onExcluir }) {
  return (
    <View style={styles.card}>
      <View style={styles.topo}>
        <Text style={styles.numero}>{encomenda.local ? 'NOVA' : `PEDIDO #${encomenda.id}`}</Text>
        {encomenda.categoria ? <Text style={styles.categoria}>{encomenda.categoria}</Text> : null}
      </View>

      <Text style={styles.titulo} numberOfLines={2}>
        {encomenda.titulo}
      </Text>
      <Text style={styles.descricao} numberOfLines={3}>
        {encomenda.descricao}
      </Text>

      {/* Linha inferior: preço à esquerda, ações à direita (space-between) */}
      <View style={styles.rodape}>
        <Text style={styles.preco}>{encomenda.preco ? formatarPreco(encomenda.preco) : ''}</Text>
        <View style={styles.acoes}>
          <Pressable onPress={onEditar} style={styles.acao} hitSlop={6}>
            <Ionicons name="create-outline" size={16} color={cores.tinta} />
            <Text style={styles.acaoTexto}>Editar</Text>
          </Pressable>
          <Pressable onPress={onExcluir} style={[styles.acao, styles.acaoExcluir]} hitSlop={6}>
            <Ionicons name="trash-outline" size={16} color={cores.erro} />
            <Text style={[styles.acaoTexto, styles.acaoExcluirTexto]}>Excluir</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: cores.superficie,
    borderRadius: 20,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: cores.borda,
  },
  topo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  numero: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
    color: cores.textoSuave,
  },
  categoria: {
    fontSize: 12,
    fontWeight: '700',
    color: cores.melEscuro,
    backgroundColor: cores.melClaro,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 10,
    overflow: 'hidden',
  },
  titulo: {
    fontSize: 16,
    fontWeight: '700',
    color: cores.texto,
    textTransform: 'capitalize',
  },
  descricao: {
    fontSize: 14,
    color: cores.textoSuave,
    marginTop: 4,
    lineHeight: 20,
  },
  rodape: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  preco: {
    fontSize: 16,
    fontWeight: '800',
    color: cores.melEscuro,
  },
  acoes: {
    flexDirection: 'row',
  },
  acao: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderRadius: 14,
    backgroundColor: cores.fundo,
    marginLeft: 8,
  },
  acaoTexto: {
    fontSize: 13,
    fontWeight: '700',
    color: cores.tinta,
    marginLeft: 4,
  },
  acaoExcluir: {
    backgroundColor: cores.erroClaro,
  },
  acaoExcluirTexto: {
    color: cores.erro,
  },
});
