import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  ScrollView,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

export default function Home() {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView 
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        
        <Image
          source={require('../../../assets/unnamed-removebg-preview.png')}
          style={styles.logo}
          resizeMode="contain"
        />

       
        <Text style={styles.titulo}>Malucos Car's</Text>

        
        <View style={styles.card}>
          <Text style={styles.informacao}>
            Malucos Car's é uma concessionária de veículos com personalidade forte, 
            jovem e irreverente, localizada em Campinas (SP). Aqui não se vende carro 
            de forma tradicional. É para quem ama carro de verdade e quer viver a 
            experiência de forma divertida e sem frescura.
          </Text>
        </View>

    
        <Pressable 
          style={styles.buttonContato} 
          onPress={() => navigation.navigate('Contato')}
        >
          <Text style={styles.buttonText}>Contato</Text>
        </Pressable>

        <Pressable 
          style={styles.buttonProdutos} 
          onPress={() => navigation.navigate('Produtos')}
        >
          <Text style={styles.buttonText}>Ver Produtos</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#000000',
  },
  container: {
    flexGrow: 1,
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  logo: {
    width: 300,
    height: 300,
    marginBottom: 0,
  },
  titulo: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#D4AF37',
    marginBottom: 30,
    textAlign: 'center',
  },
  card: {
    width: '100%',
    backgroundColor: '#1F1F1F',
    borderRadius: 12,
    padding: 20,
    marginBottom: 40,
    borderWidth: 1,
    borderColor: '#333333',
  },
  informacao: {
    color: '#CCCCCC',
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'justify',
  },
  buttonContato: {
    backgroundColor: '#D4AF37',
    height: 55,
    width: '90%',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  buttonProdutos: {
    backgroundColor: '#EAB811',
    height: 55,
    width: '90%',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#000000',
    fontSize: 18,
    fontWeight: '600',
  }
});