import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  Pressable,
  Alert,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Produtos() {
  const [quantidades, setQuantidades] = useState({
    1: '1',
    2: '1',
    3: '1',
    4: '1',
    5: '1',
  });

  const carros = [
    {
      id: 1,
      nome: "BMW M3 Competition",
      imagem: require('../../../assets/images.jpg'),
      valorNormal: 689900,
      valorPix: 659900,
      descricao: "BMW M3 Competition 2024 - Motor 3.0 Biturbo de 510cv, tração traseira e performance insana.",
    },
    {
      id: 2,
      nome: "Porsche 911 Carrera",
      imagem: require('../../../assets/323856-6000x3375.jpg'),
      valorNormal: 899900,
      valorPix: 869900,
      descricao: "Porsche 911 Carrera 2024 - O ícone dos esportivos. Motor 3.0 turbo de 385cv com aceleração brutal.",
    },
    {
      id: 3,
      nome: "Jeep Compass Trailhawk",
      imagem: require('../../../assets/vehicle_image_1630161103_d41d8cd98f00b204e9800998ecf8427e.jpg'),
      valorNormal: 289900,
      valorPix: 269900,
      descricao: "Jeep Compass Trailhawk 2025 - Versão off-road com tração 4x4, motor 2.0 turbo diesel e visual agressivo.",
    },
    {
      id: 4,
      nome: "Toyota Corolla GR-Sport",
      imagem: require('../../../assets/corollaGRS_1.jpg'),
      valorNormal: 189900,
      valorPix: 179900,
      descricao: "Toyota Corolla GR-Sport 2025 - Esportivo com suspensão esportiva, visual agressivo e confiabilidade Toyota.",
    },
    {
      id: 5,
      nome: "Volkswagen Golf GTI",
      imagem: require('../../../assets/images (1).jpg'),
      valorNormal: 239900,
      valorPix: 225900,
      descricao: "Golf GTI 2024 - O rei dos hot hatches. Motor 2.0 turbo de 245cv com dirigibilidade impecável.",
    },
  ];

  const formatarValor = (valor) => {
    return valor.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    });
  };

  // Função para atualizar a quantidade de um carro específico
  const atualizarQuantidade = (id, novaQuantidade) => {
    setQuantidades(prev => ({
      ...prev,
      [id]: novaQuantidade.replace(/[^0-9]/g, '') || '1'
    }));
  };

  const adicionarAoCarrinho = (carro) => {
    const qtd = parseInt(quantidades[carro.id]) || 1;
    
    if (qtd < 1) {
      Alert.alert("Erro", "A quantidade deve ser pelo menos 1");
      return;
    }

    Alert.alert(
      "✅ Sucesso!",
      `${qtd} × ${carro.nome} adicionado ao carrinho!\n\nMalucos Car's agradece a confiança! 🚗💨`,
      [{ text: "OK" }]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        
        <Text style={styles.tituloLoja}>Malucos Car's</Text>
        <Text style={styles.subtitulo}>Escolha seu próximo maluco por carro</Text>

        {carros.map((carro) => (
          <View key={carro.id} style={styles.cardProduto}>
            
            <View style={styles.imageContainer}>
              <Image 
                source={carro.imagem} 
                style={styles.imagem}
              />
            </View>

            <Text style={styles.nome}>{carro.nome}</Text>

            <Text style={styles.descricao}>{carro.descricao}</Text>

            <View style={styles.precosContainer}>
              <Text style={styles.valorNormal}>
                De: {formatarValor(carro.valorNormal)}
              </Text>
              <Text style={styles.valorPix}>
                À vista no PIX: {' '}
                <Text style={styles.valorPixDestaque}>
                  {formatarValor(carro.valorPix)}
                </Text>
              </Text>
            </View>

            <View style={styles.quantidadeContainer}>
              <Text style={styles.label}>Quantidade:</Text>
              <View style={styles.quantidadeBox}>
                <Pressable 
                  style={styles.btnQuantidade} 
                  onPress={() => {
                    const atual = parseInt(quantidades[carro.id]) || 1;
                    atualizarQuantidade(carro.id, Math.max(1, atual - 1).toString());
                  }}
                >
                  <Text style={styles.btnQuantidadeText}>-</Text>
                </Pressable>

                <TextInput
                  style={styles.inputQuantidade}
                  value={quantidades[carro.id]}
                  onChangeText={(text) => atualizarQuantidade(carro.id, text)}
                  keyboardType="numeric"
                  maxLength={3}
                />

                <Pressable 
                  style={styles.btnQuantidade} 
                  onPress={() => {
                    const atual = parseInt(quantidades[carro.id]) || 1;
                    atualizarQuantidade(carro.id, (atual + 1).toString());
                  }}
                >
                  <Text style={styles.btnQuantidadeText}>+</Text>
                </Pressable>
              </View>
            </View>

            <Pressable 
              style={styles.botaoCarrinho} 
              onPress={() => adicionarAoCarrinho(carro)}
            >
              <Text style={styles.botaoTexto}>Adicionar ao Carrinho</Text>
            </Pressable>
          </View>
        ))}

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
  tituloLoja: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#D4AF37',
    marginBottom: 8,
  },
  subtitulo: {
    fontSize: 18,
    color: '#AAAAAA',
    marginBottom: 30,
    textAlign: 'center',
  },
  cardProduto: {
    width: '100%',
    backgroundColor: '#111111',
    borderRadius: 18,
    padding: 20,
    marginBottom: 25,
    borderWidth: 1,
    borderColor: '#333333',
  },
  imageContainer: {
    width: '100%',
    height: 220,
    backgroundColor: '#1A1A1A',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  imagem: {
    width: '92%',
    height: '92%',
  },
  nome: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 10,
  },
  descricao: {
    fontSize: 15,
    color: '#AAAAAA',
    textAlign: 'center',
    lineHeight: 21,
    marginBottom: 20,
  },
  precosContainer: {
    width: '100%',
    backgroundColor: '#1F1F1F',
    padding: 18,
    borderRadius: 12,
    marginBottom: 25,
    alignItems: 'center',
  },
  valorNormal: {
    fontSize: 15,
    color: '#888888',
    textDecorationLine: 'line-through',
    marginBottom: 6,
  },
  valorPix: {
    fontSize: 19,
    color: '#D4AF37',
    fontWeight: '600',
  },
  valorPixDestaque: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#EAB811',
  },
  quantidadeContainer: {
    width: '100%',
    marginBottom: 25,
  },
  label: {
    color: '#FFFFFF',
    fontSize: 17,
    marginBottom: 10,
    fontWeight: '500',
  },
  quantidadeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1F1F1F',
    borderRadius: 10,
   
  },
  btnQuantidade: {
    width: 52,
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#333',
  },
  btnQuantidadeText: {
    fontSize: 26,
    color: '#D4AF37',
    fontWeight: 'bold',
  },
  inputQuantidade: {
    flex: 1,
    height: 52,
    textAlign: 'center',
    fontSize: 20,
    color: '#FFFFFF',
    backgroundColor: '#000',
  },
  botaoCarrinho: {
    backgroundColor: '#D4AF37',
    width: '100%',
    height: 58,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  botaoTexto: {
    color: '#000000',
    fontSize: 18,
    fontWeight: 'bold',
  },
});