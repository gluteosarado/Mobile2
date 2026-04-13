import { Text, ScrollView, StyleSheet, Image } from 'react-native';

export default function AssetExample() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      
     
      en
      <Text style={styles.heroName}>Homem Aranha</Text>

      <Image style={styles.logo} source={require('../assets/heroi2.webp')} />
      <Text style={styles.heroName}>Batman</Text>

      <Image style={styles.logo} source={require('../assets/heroi3.webp')} />
      <Text style={styles.heroName}>Flash, vulgo Menzinho</Text>

      <Image style={styles.logo} source={require('../assets/heroi4.webp')} />
      <Text style={styles.heroName}>Capitão america</Text>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 24,
    backgroundColor:'gray',
    paddingBottom: 200,
  },

  logo: {
    width: 500,
    height: 200,
    marginBottom: 20,
    resizeMode: 'contain',
  },

  heroName: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    color: 'blue'
  }
});
