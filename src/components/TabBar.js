import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { cores } from '../theme/cores';

// Barra de navegação inferior.
// Props: abas (lista de { id, titulo, icone }), abaAtual, onSelecionar
// "icone" é o nome de um ícone Ionicons; quando a aba está ativa usamos a versão preenchida.
export default function TabBar({ abas, abaAtual, onSelecionar }) {
  return (
    <View style={styles.container}>
      {abas.map((aba) => {
        const ativa = aba.id === abaAtual;
        return (
          <Pressable key={aba.id} style={styles.aba} onPress={() => onSelecionar(aba.id)}>
            <View style={[styles.pilula, ativa && styles.pilulaAtiva]}>
              <Ionicons
                name={ativa ? aba.icone : `${aba.icone}-outline`}
                size={22}
                color={ativa ? cores.tinta : cores.textoSuave}
              />
            </View>
            <Text style={[styles.titulo, ativa && styles.tituloAtivo]}>{aba.titulo}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    // As abas ficam em linha e dividem o espaço igualmente
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: cores.superficie,
    borderTopWidth: 1,
    borderTopColor: cores.borda,
    paddingTop: 8,
    paddingBottom: 6,
  },
  aba: {
    flex: 1,
    alignItems: 'center',
  },
  pilula: {
    width: 56,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pilulaAtiva: {
    backgroundColor: cores.melClaro,
  },
  titulo: {
    fontSize: 12,
    marginTop: 4,
    color: cores.textoSuave,
    fontWeight: '600',
  },
  tituloAtivo: {
    color: cores.tinta,
    fontWeight: '700',
  },
});
