import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.nome}>Joana Luiza Leal Almeida</Text>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Minhas Informações</Text>

        <View style={styles.linha}>
          <View style={styles.iconBox}>
            <Ionicons name="mail" size={20} color="#1E40AF" />
          </View>
          <View style={styles.linhaTexto}>
            <Text style={styles.label}>Email</Text>
            <Text style={styles.valor}>joana@gmail.com</Text>
          </View>
        </View>

        <View style={styles.separador} />

        <View style={styles.linha}>
          <View style={styles.iconBox}>
            <Ionicons name="call" size={20} color="#1E40AF" />
          </View>
          <View style={styles.linhaTexto}>
            <Text style={styles.label}>Telefone</Text>
            <Text style={styles.valor}>(99) 99999-9999</Text>
          </View>
        </View>

        <View style={styles.separador} />

        <View style={styles.linha}>
          <View style={styles.iconBox}>
            <Ionicons name="school" size={20} color="#1E40AF" />
          </View>
          <View style={styles.linhaTexto}>
            <Text style={styles.label}>Estudante</Text>
            <Text style={styles.valor}>ADS</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EAF2FF',
    padding: 16,
  },

  nome: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginBottom: 16,
    textAlign: 'center',
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#1E40AF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 4,
    borderLeftWidth: 4,
    borderLeftColor: '#5B8DEF',
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E3A8A',
    marginBottom: 18,
  },

  linha: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },

  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#DBEAFE',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  linhaTexto: {
    flex: 1,
  },

  label: {
    fontSize: 13,
    color: '#475569',
    marginBottom: 3,
    fontWeight: '600',
  },

  valor: {
    fontSize: 16,
    color: '#1E3A8A',
    fontWeight: '500',
  },

  separador: {
    height: 1,
    backgroundColor: '#E5EDFF',
    marginVertical: 4,
  },
});
