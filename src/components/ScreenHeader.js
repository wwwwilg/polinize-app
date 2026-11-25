import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { cores, fonteTitulo } from '../theme/cores';

// Cabeçalho das telas. Se receber onVoltar, mostra o botão de voltar.
// "sobretitulo" é a linha pequena acima do título (opcional).
export default function ScreenHeader({ titulo, subtitulo, sobretitulo, onVoltar }) {
  return (
    <View style={styles.container}>
      {onVoltar && (
        <Pressable onPress={onVoltar} style={styles.botaoVoltar} hitSlop={10}>
          <Ionicons name="chevron-back" size={22} color={cores.tinta} />
        </Pressable>
      )}
      <View style={styles.textos}>
        {sobretitulo ? <Text style={styles.sobretitulo}>{sobretitulo}</Text> : null}
        <Text style={styles.titulo} numberOfLines={2}>
          {titulo}
        </Text>
        {subtitulo ? <Text style={styles.subtitulo}>{subtitulo}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 16,
  },
  botaoVoltar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: cores.superficie,
    borderWidth: 1,
    borderColor: cores.borda,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  textos: {
    flex: 1, // ocupa o espaço que sobra ao lado do botão
  },
  sobretitulo: {
    fontSize: 12,
    fontWeight: '700',
    color: cores.melEscuro,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  titulo: {
    fontFamily: fonteTitulo,
    fontSize: 28,
    color: cores.texto,
  },
  subtitulo: {
    fontSize: 14,
    color: cores.textoSuave,
    marginTop: 4,
  },
});
