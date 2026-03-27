import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Pressable,
  Alert,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FontAwesome, MaterialIcons, Ionicons } from '@expo/vector-icons';

export default function Contato() {

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        
        <Text style={styles.titulo}>Entre em Contato</Text>
        <Text style={styles.subtitulo}>Malucos Car's - Campinas/SP</Text>

        
        <View style={styles.card}>

          
          <Pressable style={styles.item}>
            <View style={styles.iconContainer}>
              <FontAwesome name="phone" size={28} color="#D4AF37" />
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.label}>Telefone</Text>
              <Text style={styles.valor}>(19) 3234-5678</Text>
            </View>
            <MaterialIcons name="call" size={24} color="#666" />
          </Pressable>

          
          <Pressable style={styles.item}>
            <View style={styles.iconContainer}>
              <FontAwesome name="whatsapp" size={28} color="#25D366" />
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.label}>WhatsApp</Text>
              <Text style={styles.valor}>(11) 99999-9999</Text>
            </View>
            <Ionicons name="chatbubble-ellipses" size={24} color="#666" />
          </Pressable>

          
          <Pressable style={styles.item}>
            <View style={styles.iconContainer}>
              <MaterialIcons name="location-on" size={28} color="#D4AF37" />
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.label}>Endereço</Text>
              <Text style={styles.valor}>
                Av. Brasil, 1234 - Jardim América{'\n'}
                Campinas - SP, CEP 13000-000
              </Text>
            </View>
            <MaterialIcons name="map" size={24} color="#666" />
          </Pressable>

          
          <View style={styles.item}>
            <View style={styles.iconContainer}>
              <Ionicons name="business" size={28} color="#D4AF37" />
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.label}>CNPJ</Text>
              <Text style={styles.valor}>12.345.678/0001-90</Text>
            </View>
          </View>

          
          <View style={styles.item}>
            <View style={styles.iconContainer}>
              <MaterialIcons name="access-time" size={28} color="#D4AF37" />
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.label}>Horário de Funcionamento</Text>
              <Text style={styles.valor}>
                Segunda a Sexta: 08:00 às 18:00
                Sábado: 08:00 às 14:00
              </Text>
            </View>
          </View>

        </View>

        
        <Text style={styles.rodape}>
          Estamos prontos para te ajudar a encontrar o carro dos seus sonhos! 🚗
        </Text>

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
    padding: 20,
    alignItems: 'center',
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#D4AF37',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitulo: {
    fontSize: 18,
    color: '#AAAAAA',
    marginBottom: 30,
    textAlign: 'center',
  },
  card: {
    width: '100%',
    backgroundColor: '#1F1F1F',
    borderRadius: 16,
    padding: 10,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: '#333',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  iconContainer: {
    width: 50,
    alignItems: 'center',
  },
  textContainer: {
    flex: 1,
    marginLeft: 10,
  },
  label: {
    fontSize: 14,
    color: '#888888',
    marginBottom: 4,
  },
  valor: {
    fontSize: 16,
    color: '#FFFFFF',
    lineHeight: 22,
  },
  rodape: {
    fontSize: 16,
    color: '#D4AF37',
    textAlign: 'center',
    fontStyle: 'italic',
    marginTop: 10,
  },
});