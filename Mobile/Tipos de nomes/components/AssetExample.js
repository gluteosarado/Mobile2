import { Text, View, StyleSheet, Image } from 'react-native';

export default function AssetExample() {
  return (
    <View style={styles.container}>
      <Text style={styles.paragraph}>
        Arthur Negrore
      </Text>
      <Text style={styles.paragraph2}>
        Gaybriel rodrigues 
      </Text>
      <Text style={styles.paragraph3}>
        Kaua 
      </Text>
      <Image style={styles.logo} source={require('../assets/snack-icon.png')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    
  },
  paragraph: {
    margin: 24,
    marginTop: 0,
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center',
    color:'blue',
    fontFamily: 'times new roman',
  },
    paragraph2: {
    margin: 24,
    marginTop: 0,
    fontWeight: 'bold',
    textAlign: 'left',
    color:'red',
    fontSize:36 ,
    fontFamily: 'courier',

  },
    paragraph3: {
    margin: 24,
    marginTop: 0,
    fontSize: 67,
    fontWeight: 'bold',
    textAlign: 'right',
    color:'green',
    fontFamily: 'Agency FB',
  },
  
  logo: {
    height: 128,
    width: 128,
    
  }
});
