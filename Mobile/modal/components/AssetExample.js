import React, { useState } from 'react';
import { Text, View, StyleSheet, Image, TouchableOpacity, Modal, Button } from 'react-native';

export default function AssetExample() {
  const [visivel, setVisivel] = useState(false);
  const [imagemSelecionada, setImagemSelecionada] = useState(null);
  const [textoSelecionado, setTextoSelecionado] = useState('');

  const abrirModal = (imagem, texto) => {
    setImagemSelecionada(imagem);
    setTextoSelecionado(texto);
    setVisivel(true);
  };

  return (
    <View style={styles.container}>
      <Modal visible={visivel} transparent={true} animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            {imagemSelecionada && <Image source={imagemSelecionada} style={styles.fullImage} />}
            <Text style={styles.textoModal}>{textoSelecionado}</Text>
            <Button title="Fechar" onPress={() => setVisivel(false)} />
          </View>
        </View>
      </Modal>

      <View style={styles.linhaDeImagens}>
        <TouchableOpacity 
          style={styles.item} 
          onPress={() => abrirModal(require('../assets/1.jpeg'), 'EITA BIXO SABIDO')}
        >
          <Image source={require('../assets/1.jpeg')} style={styles.logo}/>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.item} 
          onPress={() => abrirModal(require('../assets/2.jpg'), 'EU SOU FÃ DE RESIDENT EVIL, JOGUEI TODOS, ZEREI TODOS!')}
        >
          <Image source={require('../assets/2.jpg')} style={styles.logo}/>
        </TouchableOpacity>
      </View>

      <View style={styles.linhaDeImagens}>
        <TouchableOpacity 
          style={styles.item} 
          onPress={() => abrirModal(require('../assets/3.png'), 'EU QUERO TODOS OS PALS')}
        >
          <Image source={require('../assets/3.png')} style={styles.logo}/>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.item} 
          onPress={() => abrirModal(require('../assets/4.jpg'), 'CONTÉM LEITE. ENTÃO É UM MONSTER COM LEITE')}
        >
          <Image source={require('../assets/4.jpg')} style={styles.logo}/>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center', 
  },
  linhaDeImagens: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    marginVertical: 10,
  },
  item: {
    alignItems: 'center',
  },
  logo: {
    height: 150,
    width: 150,
    borderRadius: 10,
    resizeMode: 'cover',
  },
  modalContainer: { 
    flex: 1, 
    backgroundColor: 'rgba(0,0,0,0.7)', 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  modalContent: { 
    backgroundColor: 'white', 
    padding: 20, 
    borderRadius: 10, 
    alignItems: 'center', 
    width: '80%' 
  },
  fullImage: { 
    width: 250, 
    height: 250, 
    marginBottom: 15,
    borderRadius: 10
  },
  textoModal: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    marginBottom: 20, 
    textAlign: 'center' 
  }
});
