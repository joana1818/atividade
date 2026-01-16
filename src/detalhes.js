import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';

export default function Detalhes({ route }) {
  const { id } = route.params;
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);
  const [dados, setDados] = useState(null);

  const buscarDados = () => {
    setCarregando(true);
    setErro(false);

    setTimeout(() => {
      if (Math.random() < 0.4) {
        setErro(true);
        setCarregando(false);
      } else {
        setDados({
          id: id,
          nome: `Sobre o curso ${id}`,
          descricao: 'É uma graduação tecnológica, focada na formação rápida e prática de profissionais para a área de TI',
        });
        setCarregando(false);
      }
    }, 1000);
  };

  useEffect(() => {
    buscarDados();
  }, [id]);
//carregamento
  if (carregando) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" color="#0066cc" />
        <Text style={styles.textoCarregando}>Carregando detalhes...</Text>
      </View>
    );
  }

  //erro
  if (erro) {
    return (
      <View style={styles.centro}>
        <Text style={styles.textoErro}>Erro ao carregar</Text>
        <Text style={styles.textoErroDesc}>Não foi possível buscar os dados</Text>
        <TouchableOpacity style={styles.botaoTentar} onPress={buscarDados}>
          <Text style={styles.textoBotao}>Tentar Novamente</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Tela normal
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.labelId}>ID:</Text>
        <Text style={styles.valorId}>{dados.id}</Text>

        <Text style={styles.label}>Nome:</Text>
        <Text style={styles.valor}>{dados.nome}</Text>

        <Text style={styles.label}>Descrição:</Text>
        <Text style={styles.valor}>{dados.descricao}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  centro: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  card: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 8,
  },
  labelId: {
    fontSize: 12,
    color: '#666',
  },
  valorId: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#0066cc',
    marginBottom: 20,
  },
  label: {
    fontSize: 12,
    color: '#666',
    marginTop: 15,
  },
  valor: {
    fontSize: 16,
    marginTop: 5,
  },
  textoCarregando: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  textoErro: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  textoErroDesc: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
  },
  botaoTentar: {
    backgroundColor: '#0066cc',
    padding: 15,
    borderRadius: 8,
  },
  textoBotao: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
});