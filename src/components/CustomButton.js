import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { cores } from '../theme/cores';

// Botão reutilizável. Tudo vem por props:
// - titulo: texto do botão
// - onPress: função chamada ao tocar
// - variante: 'primario' | 'secundario' | 'perigo'
// - icone: nome de um ícone Ionicons (opcional)
// - carregando: mostra um loading no lugar do texto
// - desabilitado: impede o toque
export default function CustomButton({
  titulo,
  onPress,
  variante = 'primario',
  icone,
  carregando = false,
  desabilitado = false,
  style,
}) {
  const bloqueado = desabilitado || carregando;
  const corTexto = variante === 'secundario' ? cores.tinta : cores.fundo;

  return (
    <Pressable
      onPress={onPress}
      disabled={bloqueado}
      style={({ pressed }) => [
        styles.base,
        styles[variante],
        pressed && styles.pressionado,
        bloqueado && styles.bloqueado,
        style,
      ]}
    >
      {carregando ? (
        <ActivityIndicator color={corTexto} />
      ) : (
        <>
          {icone ? <Ionicons name={icone} size={18} color={corTexto} style={styles.icone} /> : null}
          <Text style={[styles.texto, { color: corTexto }]}>{titulo}</Text>
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 54,
    paddingHorizontal: 22,
    borderRadius: 27,
    // Ícone e texto lado a lado, centralizados nos dois eixos
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primario: {
    backgroundColor: cores.tinta,
  },
  secundario: {
    backgroundColor: cores.melClaro,
  },
  perigo: {
    backgroundColor: cores.erro,
  },
  pressionado: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  bloqueado: {
    opacity: 0.5,
  },
  icone: {
    marginRight: 8,
  },
  texto: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});
