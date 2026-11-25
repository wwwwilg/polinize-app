import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import CustomButton from '../components/CustomButton';
import OrderCard from '../components/OrderCard';
import ScreenHeader from '../components/ScreenHeader';
import { api, mensagemDeErro } from '../services/api';
import { cores, fonteTitulo } from '../theme/cores';

// Converte um "post" do JSONPlaceholder para o formato de encomenda do app
function converterPost(post) {
  return {
    id: post.id,
    titulo: post.title,
    descricao: post.body,
    categoria: 'Online',
    preco: null,
    local: false,
  };
}

// Tela 4: Lista da API (Encomendas)
// A lista em si fica guardada no App (props encomendas / setEncomendas)
// para que a tela de Cadastro consiga adicionar itens nela.
export default function ApiListScreen({ encomendas, setEncomendas, apiCarregada, setApiCarregada, onEditar }) {
  // Começa "carregando" se a API ainda não foi buscada (evita piscar "Nenhum item" antes do loading)
  const [carregando, setCarregando] = useState(!apiCarregada);
  const [erro, setErro] = useState(null);
  const [textoBusca, setTextoBusca] = useState('');
  const [termoAplicado, setTermoAplicado] = useState('');

  async function buscarEncomendas() {
    setCarregando(true);
    setErro(null);
    try {
      const resposta = await api.get('/posts');
      const daApi = resposta.data.map(converterPost);
      // Mantém no topo as encomendas criadas no app e coloca as da API depois
      setEncomendas((atuais) => [...atuais.filter((e) => e.local), ...daApi]);
      setApiCarregada(true);
    } catch (e) {
      setErro(mensagemDeErro(e));
    } finally {
      setCarregando(false);
    }
  }

  // useEffect com [] roda uma vez, quando a tela abre.
  // Se a lista já foi carregada antes, não busca de novo (para não perder o que foi cadastrado).
  useEffect(() => {
    if (!apiCarregada) {
      buscarEncomendas();
    }
  }, []);

  function buscar() {
    if (textoBusca.trim() === '') {
      Alert.alert('Busca vazia', 'Digite o nome de uma encomenda para buscar.');
      return; // não busca com o campo vazio
    }
    setTermoAplicado(textoBusca.trim().toLowerCase());
  }

  function limparBusca() {
    setTextoBusca('');
    setTermoAplicado('');
  }

  function confirmarExclusao(encomenda) {
    Alert.alert('Excluir encomenda', `Tem certeza que deseja excluir "${encomenda.titulo}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Excluir', style: 'destructive', onPress: () => excluir(encomenda) },
    ]);
  }

  async function excluir(encomenda) {
    try {
      await api.delete(`/posts/${encomenda.id}`);
      setEncomendas((atuais) => atuais.filter((e) => e.id !== encomenda.id));
      Alert.alert('Pronto', 'Encomenda excluída.');
    } catch (e) {
      Alert.alert('Erro ao excluir', mensagemDeErro(e));
    }
  }

  // Aplica o filtro da busca (no título ou na descrição)
  const encomendasVisiveis = termoAplicado
    ? encomendas.filter(
        (e) => e.titulo.toLowerCase().includes(termoAplicado) || e.descricao.toLowerCase().includes(termoAplicado),
      )
    : encomendas;

  // --- Estados especiais: carregando e erro ---
  if (carregando) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" color={cores.mel} />
        <Text style={styles.textoCentro}>Carregando encomendas...</Text>
      </View>
    );
  }

  if (erro) {
    return (
      <View style={styles.centro}>
        <View style={styles.iconeErro}>
          <Ionicons name="cloud-offline-outline" size={36} color={cores.erro} />
        </View>
        <Text style={styles.tituloErro}>Ops! Não foi possível carregar</Text>
        <Text style={styles.textoCentro}>{erro}</Text>
        <CustomButton titulo="Tentar novamente" onPress={buscarEncomendas} style={styles.botaoErro} />
      </View>
    );
  }

  return (
    <View style={styles.tela}>
      <ScreenHeader sobretitulo="Pedidos" titulo="Encomendas" subtitulo="Recebidas pela API da loja" />

      {/* Campo de busca e botão lado a lado */}
      <View style={styles.linhaBusca}>
        <View style={styles.campoBusca}>
          <Ionicons name="search" size={18} color={cores.textoSuave} />
          <TextInput
            style={styles.input}
            placeholder="Buscar encomenda..."
            placeholderTextColor={cores.textoSuave}
            value={textoBusca}
            onChangeText={setTextoBusca}
            onSubmitEditing={buscar}
            returnKeyType="search"
          />
        </View>
        <CustomButton titulo="Buscar" onPress={buscar} style={styles.botaoBuscar} />
      </View>

      {termoAplicado ? (
        <View style={styles.linhaFiltro}>
          <Text style={styles.textoFiltro}>
            {encomendasVisiveis.length} resultado(s) para "{termoAplicado}"
          </Text>
          <Text style={styles.limpar} onPress={limparBusca}>
            Limpar
          </Text>
        </View>
      ) : null}

      <FlatList
        data={encomendasVisiveis}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.lista}
        renderItem={({ item }) => (
          <OrderCard encomenda={item} onEditar={() => onEditar(item)} onExcluir={() => confirmarExclusao(item)} />
        )}
        ListEmptyComponent={<Text style={styles.vazio}>Nenhum item encontrado</Text>}
        onRefresh={buscarEncomendas}
        refreshing={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  centro: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
    backgroundColor: cores.fundo,
  },
  textoCentro: {
    marginTop: 12,
    fontSize: 15,
    color: cores.textoSuave,
    textAlign: 'center',
  },
  iconeErro: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: cores.erroClaro,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tituloErro: {
    marginTop: 16,
    fontFamily: fonteTitulo,
    fontSize: 22,
    color: cores.texto,
    textAlign: 'center',
  },
  botaoErro: {
    marginTop: 20,
    alignSelf: 'stretch',
  },
  linhaBusca: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  campoBusca: {
    flex: 1, // o campo ocupa todo o espaço que o botão não usa
    flexDirection: 'row',
    alignItems: 'center',
    height: 54,
    borderWidth: 1,
    borderColor: cores.borda,
    borderRadius: 27,
    paddingHorizontal: 20,
    backgroundColor: cores.superficie,
  },
  input: {
    flex: 1,
    height: '100%',
    marginLeft: 8,
    fontSize: 15,
    color: cores.texto,
  },
  botaoBuscar: {
    marginLeft: 8,
  },
  linhaFiltro: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  textoFiltro: {
    flex: 1,
    fontSize: 13,
    color: cores.textoSuave,
  },
  limpar: {
    fontSize: 14,
    fontWeight: '700',
    color: cores.melEscuro,
    marginLeft: 12,
  },
  lista: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  vazio: {
    textAlign: 'center',
    fontSize: 16,
    color: cores.textoSuave,
    marginTop: 40,
  },
});
