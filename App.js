import { useEffect, useState } from 'react';
import { BackHandler, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import TabBar from './src/components/TabBar';
import ApiListScreen from './src/screens/ApiListScreen';
import HomeScreen from './src/screens/HomeScreen';
import ProductDetailScreen from './src/screens/ProductDetailScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import WelcomeScreen from './src/screens/WelcomeScreen';
import { cores } from './src/theme/cores';

const ABAS = [
  { id: 'home', titulo: 'Início', icone: 'flower' },
  { id: 'encomendas', titulo: 'Encomendas', icone: 'receipt' },
  { id: 'cadastro', titulo: 'Cadastrar', icone: 'add-circle' },
];

// O App controla a navegação com um estado simples (qual tela está aberta)
// e guarda os dados que mais de uma tela precisa usar.
export default function App() {
  const [mostrarBoasVindas, setMostrarBoasVindas] = useState(true);
  const [abaAtual, setAbaAtual] = useState('home');
  const [produtoSelecionado, setProdutoSelecionado] = useState(null);

  // Encomendas ficam aqui porque a tela de Lista e a de Cadastro usam a mesma lista
  const [encomendas, setEncomendas] = useState([]);
  const [apiCarregada, setApiCarregada] = useState(false);
  const [encomendaEmEdicao, setEncomendaEmEdicao] = useState(null);

  // Botão "voltar" do Android: volta para a tela anterior em vez de fechar o app
  useEffect(() => {
    const assinatura = BackHandler.addEventListener('hardwareBackPress', () => {
      if (produtoSelecionado) {
        setProdutoSelecionado(null);
        return true; // true = "já tratei o voltar"
      }
      if (!mostrarBoasVindas && abaAtual !== 'home') {
        setAbaAtual('home');
        return true;
      }
      return false; // deixa o Android fechar o app
    });
    return () => assinatura.remove();
  }, [produtoSelecionado, abaAtual, mostrarBoasVindas]);

  function trocarAba(id) {
    setProdutoSelecionado(null);
    if (id !== 'cadastro') setEncomendaEmEdicao(null);
    setAbaAtual(id);
  }

  function editarEncomenda(encomenda) {
    setEncomendaEmEdicao(encomenda);
    setAbaAtual('cadastro');
  }

  function encomendaSalva(encomenda, ehEdicao) {
    if (ehEdicao) {
      setEncomendas((atuais) => atuais.map((e) => (e.id === encomenda.id ? encomenda : e)));
      setEncomendaEmEdicao(null);
      setAbaAtual('encomendas');
    } else {
      // Nova encomenda entra no topo da lista
      setEncomendas((atuais) => [encomenda, ...atuais]);
    }
  }

  function renderTela() {
    if (produtoSelecionado) {
      return <ProductDetailScreen produto={produtoSelecionado} onVoltar={() => setProdutoSelecionado(null)} />;
    }
    if (abaAtual === 'encomendas') {
      return (
        <ApiListScreen
          encomendas={encomendas}
          setEncomendas={setEncomendas}
          apiCarregada={apiCarregada}
          setApiCarregada={setApiCarregada}
          onEditar={editarEncomenda}
        />
      );
    }
    if (abaAtual === 'cadastro') {
      return (
        <RegisterScreen
          encomendaEmEdicao={encomendaEmEdicao}
          onSalvo={encomendaSalva}
          onCancelarEdicao={() => setEncomendaEmEdicao(null)}
        />
      );
    }
    return <HomeScreen onAbrirProduto={setProdutoSelecionado} />;
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" backgroundColor={cores.fundo} />
      {mostrarBoasVindas ? (
        <WelcomeScreen onComecar={() => setMostrarBoasVindas(false)} />
      ) : (
        <SafeAreaView style={styles.tela} edges={['top', 'left', 'right']}>
          <View style={styles.conteudo}>{renderTela()}</View>
          {/* A barra fica num SafeAreaView próprio para pintar de branco a área do gesto do celular */}
          <SafeAreaView edges={['bottom']} style={styles.areaBarra}>
            <TabBar abas={ABAS} abaAtual={produtoSelecionado ? 'home' : abaAtual} onSelecionar={trocarAba} />
          </SafeAreaView>
        </SafeAreaView>
      )}
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  conteudo: {
    flex: 1, // a tela ocupa todo o espaço acima da barra de abas
  },
  areaBarra: {
    backgroundColor: cores.superficie,
  },
});
