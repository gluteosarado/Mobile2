import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Button } from 'react-native'; 
import { Card } from 'react-native-paper';


export default function App() {
  const [numero1, setNumero1] = useState('');
  const [numero2, setNumero2] = useState('');
  const [operacao, setOperacao] = useState(null);
  const [res, setRes] = useState('');

  const realizarCalculo = () => {
    // Corrigido: usando os nomes certos das variáveis do seu useState
    const n1 = parseFloat(numero1);
    const n2 = parseFloat(numero2);

    if (isNaN(n1) || isNaN(n2) || !operacao) {
      setRes('Erro: Preencha tudo!');
      return;
    }

    let resultado;
    switch (operacao) {
      case '+': resultado = n1 + n2; break;
      case '-': resultado = n1 - n2; break;
      case '*': resultado = n1 * n2; break;
      case '/': resultado = n2 !== 0 ? n1 / n2 : 'Divisão por zero'; break;
      default: return;
    }
    setRes(resultado.toString());
  };

  return (
    <View style={styles.container}>
      <TextInput 
          style={styles.input}
          placeholder="Primeiro dígito"
          keyboardType="numeric"
          value={numero1}
          onChangeText={setNumero1}
      />

      {/* Botões de Operação: Agora eles apenas selecionam o símbolo */}
      <View style={styles.areaBotoes}>
        {['+', '-', '*', '/'].map((op) => (
          <View key={op} style={styles.btn}>
            <Button 
              title={op} 
              onPress={() => setOperacao(op)} 
              color={operacao === op ? "#2196F3" : "#841584"} // Muda de cor se selecionado
            />
          </View>
        ))}
      </View>

      <TextInput 
          style={styles.input}
          placeholder="Segundo dígito"
          keyboardType="numeric"
          value={numero2}
          onChangeText={setNumero2}
      />

      <View style={styles.btn2}>
        <Button title="Calcular" onPress={realizarCalculo} color="#27ae60" />
      </View>

      <TextInput 
          style={styles.input}
          placeholder="Resultado"
          value={res}
          editable={false}
      />

      
    </View>
  );
}

const styles = StyleSheet.create({
  areaBotoes: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  btn: {
    flex: 1,
    marginHorizontal: 4, 
  },
  btn2: {
    marginBottom: 15,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#ecf0f1',
    padding: 20,
  },
  input: {
    height: 45,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 12,
    paddingHorizontal: 8,
    backgroundColor: 'white',
    borderRadius: 5,
  },
});
