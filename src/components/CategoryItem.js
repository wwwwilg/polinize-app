import { Pressable, StyleSheet, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { cores } from '../theme/cores';

// "Chip" de categoria. Usado para as categorias macro, as micro
// e também no formulário de cadastro.
// Props: nome, icone (opcional, nome Ionicons), selecionado, onPress, tamanho ('grande' | 'pequeno')
export default function CategoryItem({ nome, icone, selecionado = false, onPress, tamanho = 'pequeno' }) {
  const grande = tamanho === 'grande';

  return (
    <Pressable
      onPress={onPress}
      style={[styles.chip, grande && styles.chipGrande, selecionado && styles.chipSelecionado]}
    >
      {icone ? (
        <Ionicons
          name={icone}
          size={grande ? 20 : 16}
          color={selecionado ? cores.mel : cores.tinta}
          style={styles.icone}
        />
      ) : null}
      <Text style={[styles.nome, grande && styles.nomeGrande, selecionado && styles.nomeSelecionado]}>{nome}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    // Ícone e texto lado a lado: flexDirection row
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: cores.borda,
    backgroundColor: cores.superficie,
    marginRight: 8,
    marginBottom: 8,
  },
  chipGrande: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 24,
  },
  chipSelecionado: {
    backgroundColor: cores.tinta,
    borderColor: cores.tinta,
  },
  icone: {
    marginRight: 6,
  },
  nome: {
    fontSize: 14,
    fontWeight: '600',
    color: cores.texto,
  },
  nomeGrande: {
    fontSize: 15,
  },
  nomeSelecionado: {
    color: cores.fundo,
  },
});
