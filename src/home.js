import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function Home({ navigation }) {
  const [carregando, setCarregando] = useState(true);
  const [itens, setItens] = useState([]);

  useEffect(() => {
    setTimeout(() => {
      setItens([
        'O que é ADS?',
        'Como funciona?', 
        'Qual o conteúdo?'
      ]);
      setCarregando(false);
    }, 1500);
  }, []);

  if (carregando) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" color="#5B8DEF" />
        <Text style={styles.textoCarregando}>Carregando...</Text>
      </View>
    );
  }

  if (itens.length === 0) {
    return (
      <View style={styles.centro}>
        <View style={styles.emptyIconBox}>
          <Ionicons name="folder-open-outline" size={70} color="#5B8DEF" />
        </View>
        <Text style={styles.textoVazio}>Nenhum item encontrado</Text>
        <Text style={styles.subtituloVazio}>
          Não há dados disponíveis no momento
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.welcomeBox}>
        <View>
          <Text style={styles.welcomeText}>
            Faculdade de Análise e Desenvolvimento de Sistemas
          </Text>
          <Text style={styles.subtitulo}>Bem-vindo ao curso!</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>O que você quer saber?</Text>

      {itens.map((item, index) => (
        <TouchableOpacity
          key={index}
          style={[
            styles.card,
            { borderLeftColor: '#5B8DEF' }
          ]}
          onPress={() => navigation.navigate('Detalhes', { id: index + 1 })}
          activeOpacity={0.7}
        >
          <View style={styles.cardContent}>
            <View style={styles.iconBox}>
              <Ionicons name="information-circle" size={24} color="#1E40AF" />
            </View>

            <View style={styles.cardInfo}>
              <Text style={styles.cardTitulo}>{item}</Text>
              <Text style={styles.cardSubtitulo}>
                Toque para ver detalhes • ID {index + 1}
              </Text>
            </View>
          </View>

          <View style={styles.arrowBox}>
            <Ionicons name="chevron-forward" size={20} color="#1E40AF" />
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EAF2FF',
    padding: 16,
  },

  centro: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#EAF2FF',
    padding: 20,
  },

  welcomeBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#1E40AF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 5,
    borderTopWidth: 3,
    borderTopColor: '#5B8DEF',
  },

  welcomeText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginBottom: 4,
  },

  subtitulo: {
    fontSize: 14,
    color: '#475569',
    fontWeight: '500',
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E3A8A',
    marginBottom: 16,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#1E40AF',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
    borderLeftWidth: 4,
  },

  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },

  iconBox: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: '#DBEAFE',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },

  cardInfo: {
    flex: 1,
  },

  cardTitulo: {
    fontSize: 17,
    fontWeight: '600',
    color: '#1E3A8A',
    marginBottom: 4,
  },

  cardSubtitulo: {
    fontSize: 13,
    color: '#475569',
  },

  arrowBox: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#DBEAFE',
    justifyContent: 'center',
    alignItems: 'center',
  },

  textoCarregando: {
    marginTop: 12,
    fontSize: 16,
    color: '#1E3A8A',
    fontWeight: '500',
  },

  emptyIconBox: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#DBEAFE',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },

  textoVazio: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1E3A8A',
    marginBottom: 8,
  },

  subtituloVazio: {
    fontSize: 15,
    color: '#475569',
    textAlign: 'center',
    paddingHorizontal: 40,
  },
});
