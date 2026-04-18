// Integrantes: Mateus De Azevedo Alves e João Pedro Ribeiro

import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';

const imagensDados: { [key: number]: any } = {
  1: require('./assets/dado1.png'),
  2: require('./assets/dado2.png'),
  3: require('./assets/dado3.png'),
  4: require('./assets/dado4.png'),
  5: require('./assets/dado5.png'),
  6: require('./assets/dado6.png'),
};

export default function App() {
  const [valorDado, setValorDado] = useState<number>(1);
  const [valorAnterior, setValorAnterior] = useState<number | null>(null);

  const sortearDado = () => {
    let novoNumero: number;

    do {
      novoNumero = Math.floor(Math.random() * 6) + 1;
    } while (novoNumero === valorDado);

    setValorAnterior(valorDado);
    setValorDado(novoNumero);
  };

  const definirCorFundo = () => {
    if (valorDado >= 1 && valorDado <= 3) {
      return '#e0f7fa';
    } else if (valorDado >= 4 && valorDado <= 5) {
      return '#ffd54f';
    } else {
      return '#ff8a65';
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: definirCorFundo() }]}>
      <StatusBar style="auto" />

      <Text style={styles.instrucao}>Toque no dado para sortear</Text>

      <TouchableOpacity onPress={sortearDado} activeOpacity={0.6}>
        <Image
          source={imagensDados[valorDado]}
          style={styles.imagem}
        />
      </TouchableOpacity>

      <View style={styles.infoContainer}>
        <Text style={styles.textoResultado}>
          Você tirou o número <Text style={styles.numeroDestaque}>{valorDado}</Text>!
        </Text>

        {valorAnterior !== null && (
          <Text style={styles.textoAnterior}>
            O número anterior era: {valorAnterior}
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  instrucao: {
    fontSize: 18,
    marginBottom: 40,
    color: '#444',
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  imagem: {
    width: 200,
    height: 200,
    resizeMode: 'contain',
  },
  infoContainer: {
    marginTop: 40,
    alignItems: 'center',
  },
  textoResultado: {
    fontSize: 22,
    color: '#222',
  },
  numeroDestaque: {
    fontWeight: 'bold',
    fontSize: 28,
    color: '#000',
  },
  textoAnterior: {
    marginTop: 10,
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
  },
});
