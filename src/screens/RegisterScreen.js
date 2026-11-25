import { useEffect, useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import CategoryItem from '../components/CategoryItem';
import CustomButton from '../components/CustomButton';
import ScreenHeader from '../components/ScreenHeader';
import { categoriasMacro } from '../data/produtos';
import { api, mensagemDeErro } from '../services/api';
import { cores } from '../theme/cores';

// Tela 5: Cadastro (e edição) de encomendas
// Props:
// - encomendaEmEdicao: se vier preenchida, a tela entra em modo de edição (PUT)
// - onSalvo(encomenda, ehEdicao): avisa o App para atualizar a lista
// - onCancelarEdicao: sai do modo de edição
export default function RegisterScreen({ encomendaEmEdicao, onSalvo, onCancelarEdicao }) {
  const [nome, setNome] = useState('');
  const [preco, setPreco] = useState('');
  const [descricao, setDescricao] = useState('');
  const [categoria, setCategoria] = useState('');
  const [enviando, setEnviando] = useState(false);

  const ehEdicao = Boolean(encomendaEmEdicao);

  // Quando entra em modo de edição, preenche o formulário com os dados da encomenda
  useEffect(() => {
    if (encomendaEmEdicao) {
      setNome(encomendaEmEdicao.titulo);
      setPreco(encomendaEmEdicao.preco ? String(encomendaEmEdicao.preco).replace('.', ',') : '');
      setDescricao(encomendaEmEdicao.descricao);
      setCategoria(encomendaEmEdicao.categoria === 'Online' ? '' : encomendaEmEdicao.categoria);
    } else {
      limparFormulario();
    }
  }, [encomendaEmEdicao]);

  function limparFormulario() {
    setNome('');
    setPreco('');
    setDescricao('');
    setCategoria('');
  }

  // Retorna a mensagem do primeiro problema encontrado, ou null se estiver tudo certo
  function validar() {
    if (nome.trim() === '') return 'Informe o nome do arranjo.';
    if (preco.trim() === '') return 'Informe o preço.';
    const valor = Number(preco.replace(',', '.'));
    if (Number.isNaN(valor) || valor <= 0) return 'Informe um preço válido, por exemplo 89,90.';
    if (descricao.trim() === '') return 'Escreva uma descrição para a encomenda.';
    if (categoria === '') return 'Escolha uma categoria.';
    return null;
  }

  async function salvar() {
    const problema = validar();
    if (problema) {
      Alert.alert('Campos obrigatórios', problema);
      return; // não envia nada se a validação falhar
    }

    const dados = {
      title: nome.trim(),
      body: descricao.trim(),
      preco: Number(preco.replace(',', '.')),
      categoria,
      userId: 1,
    };

    setEnviando(true);
    try {
      if (ehEdicao) {
        // PUT (ponto extra). A API de teste só conhece os ids 1 a 100;
        // encomendas criadas aqui (local) são atualizadas só no app.
        if (!encomendaEmEdicao.local) {
          await api.put(`/posts/${encomendaEmEdicao.id}`, { ...dados, id: encomendaEmEdicao.id });
        }
        onSalvo(
          { ...encomendaEmEdicao, titulo: dados.title, descricao: dados.body, preco: dados.preco, categoria },
          true,
        );
        Alert.alert('Encomenda atualizada', 'As alterações foram salvas com sucesso.');
      } else {
        const resposta = await api.post('/posts', dados);
        // O JSONPlaceholder sempre devolve id 101 (ele não grava de verdade),
        // então geramos um id único para não repetir chaves na FlatList.
        const nova = {
          id: `${resposta.data.id}-${Date.now()}`,
          titulo: resposta.data.title,
          descricao: resposta.data.body,
          preco: resposta.data.preco,
          categoria: resposta.data.categoria,
          local: true,
        };
        onSalvo(nova, false);
        Alert.alert('Encomenda cadastrada!', `"${nova.titulo}" foi enviada com sucesso e já aparece na lista.`);
      }
      limparFormulario();
    } catch (e) {
      Alert.alert('Erro ao salvar', mensagemDeErro(e));
    } finally {
      setEnviando(false);
    }
  }

  return (
    <KeyboardAvoidingView style={styles.tela} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.conteudo} keyboardShouldPersistTaps="handled">
        <ScreenHeader
          sobretitulo={ehEdicao ? 'Edição' : 'Sob medida'}
          titulo={ehEdicao ? 'Editar encomenda' : 'Nova encomenda'}
          subtitulo={ehEdicao ? 'Altere os dados e salve' : 'Conte como você imagina o arranjo'}
        />

        <View style={styles.formulario}>
          <Text style={styles.rotulo}>Nome do arranjo *</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex.: Buquê de aniversário"
            placeholderTextColor={cores.textoSuave}
            value={nome}
            onChangeText={setNome}
          />

          <Text style={styles.rotulo}>Preço (R$) *</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex.: 89,90"
            placeholderTextColor={cores.textoSuave}
            keyboardType="decimal-pad"
            value={preco}
            onChangeText={setPreco}
          />

          <Text style={styles.rotulo}>Descrição *</Text>
          <TextInput
            style={[styles.input, styles.inputGrande]}
            placeholder="Cores, flores preferidas, mensagem do cartão..."
            placeholderTextColor={cores.textoSuave}
            value={descricao}
            onChangeText={setDescricao}
            multiline
            textAlignVertical="top"
          />

          <Text style={styles.rotulo}>Categoria *</Text>
          <View style={styles.linhaCategorias}>
            {categoriasMacro.map((cat) => (
              <CategoryItem
                key={cat.id}
                nome={cat.nome}
                icone={cat.icone}
                selecionado={categoria === cat.nome}
                onPress={() => setCategoria(cat.nome)}
              />
            ))}
          </View>

          <CustomButton
            titulo={ehEdicao ? 'Salvar alterações' : 'Cadastrar encomenda'}
            icone={ehEdicao ? 'checkmark' : 'send'}
            onPress={salvar}
            carregando={enviando}
            style={styles.botao}
          />
          {ehEdicao && (
            <CustomButton
              titulo="Cancelar edição"
              variante="secundario"
              onPress={onCancelarEdicao}
              style={styles.botao}
            />
          )}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  conteudo: {
    paddingBottom: 32,
  },
  formulario: {
    paddingHorizontal: 20,
  },
  rotulo: {
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: cores.textoSuave,
    marginBottom: 8,
    marginTop: 16,
  },
  input: {
    height: 54,
    borderWidth: 1,
    borderColor: cores.borda,
    borderRadius: 16,
    paddingHorizontal: 14,
    backgroundColor: cores.superficie,
    fontSize: 15,
    color: cores.texto,
  },
  inputGrande: {
    height: 120,
    paddingTop: 14,
  },
  linhaCategorias: {
    flexDirection: 'row',
    flexWrap: 'wrap', // se não couber na linha, quebra para a próxima
  },
  botao: {
    marginTop: 20,
  },
});
