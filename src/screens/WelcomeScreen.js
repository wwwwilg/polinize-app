import { Image, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CustomButton from '../components/CustomButton';
import { cores, fonteTitulo } from '../theme/cores';
import { urlFoto } from '../utils/fotos';

// Três fotos do catálogo exibidas em círculos na abertura
const FOTOS_DESTAQUE = ['1567978581684-802453e2e2af', '1644063097724-36447e3aab73', '1738197112387-c7f920f057d8'];

// Tela 1: Boas-vindas / Onboarding
export default function WelcomeScreen({ onComecar }) {
  return (
    <SafeAreaView style={styles.tela}>
      {/* Conteúdo ocupa todo o espaço livre e fica centralizado na vertical */}
      <View style={styles.conteudo}>
        <Image source={require('../../assets/logo.png')} style={styles.logo} />

        <Text style={styles.marca}>POLINIZE</Text>
        <Text style={styles.titulo}>Bem-vindo</Text>
        <Text style={styles.subtitulo}>
          Flores, plantas e presentes que levam um pouco de jardim para quem você gosta. Escolha, encomende e receba em
          Maringá.
        </Text>

        {/* Fotos lado a lado (row), levemente sobrepostas */}
        <View style={styles.linhaFotos}>
          {FOTOS_DESTAQUE.map((codigo, indice) => (
            <Image
              key={codigo}
              source={urlFoto(codigo, 200)}
              style={[styles.fotoCirculo, indice > 0 && styles.fotoSobreposta]}
            />
          ))}
        </View>
      </View>

      {/* Rodapé fixo com o botão principal */}
      <View style={styles.rodape}>
        <CustomButton titulo="Começar" icone="arrow-forward" onPress={onComecar} />
        <Text style={styles.legenda}>Entregas de segunda a sábado</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  conteudo: {
    flex: 1, // empurra o rodapé para baixo
    justifyContent: 'center', // centraliza no eixo principal (vertical, pois é column)
    alignItems: 'center', // centraliza no eixo cruzado (horizontal)
    paddingHorizontal: 32,
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 20,
  },
  marca: {
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 4,
    color: cores.melEscuro,
  },
  titulo: {
    fontFamily: fonteTitulo,
    fontSize: 44,
    color: cores.texto,
    marginTop: 6,
    marginBottom: 14,
  },
  subtitulo: {
    fontSize: 16,
    lineHeight: 24,
    color: cores.textoSuave,
    textAlign: 'center',
    maxWidth: 320,
  },
  linhaFotos: {
    flexDirection: 'row',
    marginTop: 32,
  },
  fotoCirculo: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 3,
    borderColor: cores.fundo,
    backgroundColor: cores.placeholderImagem,
  },
  fotoSobreposta: {
    marginLeft: -14, // margem negativa faz um círculo ficar por cima do outro
  },
  rodape: {
    paddingHorizontal: 24,
    paddingBottom: 20,
  },
  legenda: {
    textAlign: 'center',
    fontSize: 12,
    color: cores.textoSuave,
    marginTop: 12,
  },
});
