import { useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import CategoryItem from '../components/CategoryItem';
import ProductCard from '../components/ProductCard';
import ScreenHeader from '../components/ScreenHeader';
import { categoriasMacro, categoriasMicro, produtos } from '../data/produtos';
import { cores, fonteTitulo } from '../theme/cores';

// Tela 2: Home
export default function HomeScreen({ onAbrirProduto }) {
  // null = nenhuma categoria selecionada (mostra tudo)
  const [macroSelecionada, setMacroSelecionada] = useState(null);
  const [microSelecionada, setMicroSelecionada] = useState(null);

  // Só as categorias micro que pertencem à macro escolhida
  const microsDaMacro = categoriasMicro.filter((micro) => micro.macroId === macroSelecionada);

  // Produtos filtrados: primeiro pela macro, depois (se houver) pela micro
  const produtosFiltrados = produtos.filter((produto) => {
    if (macroSelecionada && produto.macroId !== macroSelecionada) return false;
    if (microSelecionada && produto.microId !== microSelecionada) return false;
    return true;
  });

  function selecionarMacro(id) {
    // Tocar de novo na mesma categoria desmarca
    setMacroSelecionada(id === macroSelecionada ? null : id);
    // Ao trocar de macro, a micro anterior deixa de fazer sentido
    setMicroSelecionada(null);
  }

  function selecionarMicro(id) {
    setMicroSelecionada(id === microSelecionada ? null : id);
  }

  // Tudo que fica acima da grade (título e categorias) vai no cabeçalho da FlatList,
  // assim a tela inteira rola junto sem precisar de ScrollView.
  function renderCabecalho() {
    return (
      <View>
        <ScreenHeader sobretitulo="Polinize" titulo="O que vamos presentear hoje?" />

        {/* Faixa de destaque: texto à esquerda e ícone à direita */}
        <View style={styles.faixa}>
          <View style={styles.faixaTextos}>
            <Text style={styles.faixaTitulo}>Semana do Pólen</Text>
            <Text style={styles.faixaTexto}>Itens selecionados com preço especial</Text>
          </View>
          <View style={styles.faixaIcone}>
            <Ionicons name="flower" size={26} color={cores.mel} />
          </View>
        </View>

        <Text style={styles.secao}>Categorias</Text>
        <FlatList
          data={categoriasMacro}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listaHorizontal}
          renderItem={({ item }) => (
            <CategoryItem
              nome={item.nome}
              icone={item.icone}
              tamanho="grande"
              selecionado={item.id === macroSelecionada}
              onPress={() => selecionarMacro(item.id)}
            />
          )}
        />

        {macroSelecionada && (
          <FlatList
            data={microsDaMacro}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            contentContainerStyle={[styles.listaHorizontal, styles.listaMicro]}
            renderItem={({ item }) => (
              <CategoryItem
                nome={item.nome}
                selecionado={item.id === microSelecionada}
                onPress={() => selecionarMicro(item.id)}
              />
            )}
          />
        )}

        <View style={styles.linhaTitulo}>
          <Text style={styles.secao}>Produtos</Text>
          <Text style={styles.contador}>{produtosFiltrados.length} itens</Text>
        </View>
      </View>
    );
  }

  return (
    <FlatList
      style={styles.tela}
      data={produtosFiltrados}
      keyExtractor={(item) => item.id}
      numColumns={2}
      columnWrapperStyle={styles.linhaGrade}
      contentContainerStyle={styles.conteudo}
      ListHeaderComponent={renderCabecalho()}
      ListEmptyComponent={<Text style={styles.vazio}>Nenhum produto nesta categoria.</Text>}
      renderItem={({ item }) => <ProductCard produto={item} onPress={() => onAbrirProduto(item)} />}
    />
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  conteudo: {
    paddingBottom: 24,
  },
  faixa: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: cores.tinta,
    marginHorizontal: 20,
    marginBottom: 22,
    borderRadius: 22,
    padding: 18,
  },
  faixaTextos: {
    flex: 1,
    marginRight: 12,
  },
  faixaTitulo: {
    fontFamily: fonteTitulo,
    fontSize: 20,
    color: cores.mel,
  },
  faixaTexto: {
    fontSize: 13,
    color: cores.fundo,
    marginTop: 4,
    lineHeight: 18,
  },
  faixaIcone: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: 'rgba(227, 162, 59, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  secao: {
    fontFamily: fonteTitulo,
    fontSize: 20,
    color: cores.texto,
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  listaHorizontal: {
    paddingHorizontal: 20,
    paddingBottom: 4,
  },
  listaMicro: {
    paddingTop: 2,
  },
  linhaTitulo: {
    // Título à esquerda e contador à direita
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginTop: 8,
  },
  contador: {
    fontSize: 13,
    color: cores.textoSuave,
    paddingHorizontal: 20,
  },
  linhaGrade: {
    // Cada linha da grade tem 2 cards; space-between joga um para cada lado
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  vazio: {
    textAlign: 'center',
    color: cores.textoSuave,
    marginTop: 24,
  },
});
