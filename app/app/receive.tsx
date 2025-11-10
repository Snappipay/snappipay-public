import React, { useCallback, useRef, useState } from "react";
import {
  ScrollView,
  Text,
  View,
  Image,
  TextInput,
  TouchableOpacity,
  Modal,
  FlatList,
  StyleSheet
} from "react-native";

// Type fix for React 19 compatibility
const TouchableOpacityFixed = TouchableOpacity as any;

import btclogo from "../assets/img/btc.png";
import ethLogo from "../assets/eth.png";
import usdtLogo from "../assets/usdt.png";
import Entypo from "@expo/vector-icons/Entypo";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Link } from "expo-router";

// Cryptocurrency options
const cryptoOptions = [
  { id: 'btc', name: 'Bitcoin', symbol: 'BTC',  logo: btclogo },
  { id: 'eth', name: 'Ethereum', symbol: 'ETH', logo: ethLogo },
  { id: 'usdt', name: 'Tether', symbol: 'USDT',  logo: usdtLogo },
];

// Network options
const networkOptions = [
  { id: 'ethereum', name: 'Ethereum (ERC20)', symbol: 'ETH', },
  { id: 'bsc', name: 'BNB Smart Chain (BEP20)', symbol: 'BSC', },
  { id: 'polygon', name: 'Polygon', symbol: 'MATIC',  },
  { id: 'arbitrum', name: 'Arbitrum One', symbol: 'ARB',  },
  { id: 'optimism', name: 'Optimism', symbol: 'OP',  },
  { id: 'avalanche', name: 'Avalanche C-Chain', symbol: 'AVAX',  },
  { id: 'tron', name: 'Tron (TRC20)', symbol: 'TRX',  },
  { id: 'solana', name: 'Solana', symbol: 'SOL', },
];

const Receive = () => {
  const [selectedCrypto, setSelectedCrypto] = useState(cryptoOptions[0]);
  const [selectedNetwork, setSelectedNetwork] = useState(networkOptions[0]);
  const [showCryptoModal, setShowCryptoModal] = useState(false);
  const [showNetworkModal, setShowNetworkModal] = useState(false);
  const [amount, setAmount] = useState('');

  const handleCryptoSelect = (crypto: any) => {
    setSelectedCrypto(crypto);
    setShowCryptoModal(false);
  };

  const handleNetworkSelect = (network: any) => {
    setSelectedNetwork(network);
    setShowNetworkModal(false);
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#020202" }}>
       {/* Header */}
       <View
            style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between", 
                paddingTop: 80,
                paddingHorizontal: 20,
                marginBottom:20
            }}
            >
            {/* Left: Back Arrow */}
            <Link href="/home" asChild>
                <TouchableOpacity>
                <Image source={require('../assets/back-arrow.png')} style={{height:30, width:30}}/>
                </TouchableOpacity>
            </Link>

            {/* Center: Title */}
            <Text
                style={{
                  fontSize: 18,
                  lineHeight:32,
                  fontWeight: "600",
                  color: "#ffffff",
                  fontFamily: "Manrope",
                }}
            >
              Receive Crypto
            </Text>

            <View style={{ width: 24 }} />
            </View>
              <ScrollView
                style={{
                  flex: 1,
                  paddingHorizontal: 20,
                }}
                contentContainerStyle={{ paddingBottom: 20 }}
              >

         {/* Cryptocurrency Selection */}
         <View style={styles.container}>
          <Text style={styles.label}>
            Select Crypto Asset
          </Text>
          <TouchableOpacityFixed
            onPress={() => setShowCryptoModal(true)}
            style={styles.textInput}
          >
            <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
              <Image source={selectedCrypto.logo} style={{ width: 30, height: 30 }} />
              <View style={{ gap: 6 }}>
                <Text
                  style={{
                    fontFamily: "Manrope",
                    fontSize: 14,
                    color: "#ffffff",
                  }}
                >
                  {selectedCrypto.name}
                </Text>
              </View>
            </View>
            <Entypo name='chevron-down' size={24} color='#9CA3AF' />
          </TouchableOpacityFixed>
        </View>





        {/* Select Network */}
        <View style={styles.container}>
          <Text style={styles.label}>
            Select Network
          </Text>
          <TouchableOpacityFixed
            onPress={() => setShowNetworkModal(true)}
            style={styles.textInput}
          >
            <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
              <View style={{
                width: 40,
                height: 40,
                borderRadius: '100%',
                backgroundColor: "#374151",
                justifyContent: 'center',
                alignItems: 'center',
              }}>
                <Text style={{
                  fontFamily: "Manrope",
                  fontSize: 10,
                  color: "#ffffff",
                  fontWeight: "600",
                }}>
                  {selectedNetwork.symbol}
                </Text>
              </View>
              <View style={{ gap: 2 }}>
                <Text
                  style={{
                    fontFamily: "Manrope",
                    fontSize: 14,
                    color: "#ffffff",
                  }}
                >
                  {selectedNetwork.name}
                </Text>
              
              </View>
            </View>
            <Entypo name='chevron-down' size={24} color='#9CA3AF' />
          </TouchableOpacityFixed>
        </View>
      </ScrollView>

       {/* Receive Crypto Button */}
       <View style={{ margin: 10, paddingBottom: 20 }}>
            {/* Buy Crypto Button - Fixed at Bottom */}
      <View style={styles.bottomButtonContainer}>
        <Link 
          href={'/depositUSDT'}
          asChild
        >
          <TouchableOpacityFixed style={styles.buyButton}>
            <Text style={styles.buyButtonText}>
              Continue
            </Text>
          </TouchableOpacityFixed>
        </Link>
      </View>
        </View>

      {/* Cryptocurrency Selection Modal */}
     <Modal
        visible={showCryptoModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowCryptoModal(false)}
      >
        <View style={{
          flex: 1,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          justifyContent: 'flex-end',
        }}>
          <View style={{
            backgroundColor: "#0f0c1d",
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            maxHeight: "85%",
            paddingBottom: 40,
          }}>
            {/* Modal Header */}
            <View style={{ 
              padding: 20, 
              borderBottomWidth: 1, 
              borderBottomColor: "#374151",
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
              <Text style={{
                color: "#ffffff",
                fontSize: 20,
                fontWeight: "600",
                fontFamily: "Manrope",
              }}>
                Select Asset
              </Text>
              <TouchableOpacityFixed onPress={() => setShowCryptoModal(false)}>
                <FontAwesome name='times' size={24} color='#9CA3AF' />
              </TouchableOpacityFixed>
            </View>

            {/* Results count */}
            <Text style={{
              color: "#9CA3AF",
              fontSize: 14,
              paddingHorizontal: 20,
              marginTop: 10,
              fontFamily: "Manrope",
            }}>
              {cryptoOptions.length} asset{cryptoOptions.length !== 1 ? 's' : ''} available
            </Text>

            {/* Assets List */}
            <FlatList
              data={cryptoOptions}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              style={{ marginTop: 10 }}
              renderItem={({ item, index }) => (
                <TouchableOpacityFixed
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    paddingHorizontal: 20,
                    paddingVertical: 15,
                    borderBottomWidth: index === cryptoOptions.length - 1 ? 0 : 1,
                    borderBottomColor: "#374151",
                    backgroundColor: selectedCrypto.id === item.id ? "#374151" : "transparent",
                  }}
                  onPress={() => handleCryptoSelect(item)}
                >
                  <View style={{
                    width: 40,
                    height: 40,
                    borderRadius: 20,
                    backgroundColor: "#374151",
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginRight: 12,
                  }}>
                    <Image source={item.logo} style={{ width: 24, height: 24 }} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{
                      fontFamily: "Manrope",
                      fontSize: 16,
                      color: "#ffffff",
                    }}>
                      {item.name}
                    </Text>
                   
                  </View>
                  {selectedCrypto.id === item.id && (
                    <FontAwesome name='check-circle' size={22} color='#755AE2' />
                  )}
                </TouchableOpacityFixed>
              )}
            />
          </View>
        </View>
      </Modal>
    



      {/* Network Selection Modal */}
      <Modal
        visible={showNetworkModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowNetworkModal(false)}
      >
        <View style={{
          flex: 1,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          justifyContent: 'flex-end',
        }}>
          <View style={{
            backgroundColor: "#0f0c1d",
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            maxHeight: "85%",
            paddingBottom: 40,
          }}>
            {/* Modal Header */}
            <View style={{ 
              padding: 20, 
              borderBottomWidth: 1, 
              borderBottomColor: "#374151",
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
              <Text style={{
                color: "#ffffff",
                fontSize: 20,
                fontWeight: "600",
                fontFamily: "Manrope",
              }}>
                Select Network
              </Text>
              <TouchableOpacityFixed onPress={() => setShowNetworkModal(false)}>
                <FontAwesome name='times' size={24} color='#9CA3AF' />
              </TouchableOpacityFixed>
            </View>

            {/* Results count */}
            <Text style={{
              color: "#9CA3AF",
              fontSize: 14,
              paddingHorizontal: 20,
              marginTop: 10,
              fontFamily: "Manrope",
            }}>
              {networkOptions.length} network{networkOptions.length !== 1 ? 's' : ''} available
            </Text>

            {/* Networks List */}
            <FlatList
              data={networkOptions}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              style={{ marginTop: 10 }}
              renderItem={({ item, index }) => (
                <TouchableOpacityFixed
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    paddingHorizontal: 20,
                    paddingVertical: 15,
                    borderBottomWidth: index === networkOptions.length - 1 ? 0 : 1,
                    borderBottomColor: "#374151",
                    backgroundColor: selectedNetwork.id === item.id ? "#374151" : "transparent",
                  }}
                  onPress={() => handleNetworkSelect(item)}
                >
                  <View style={{
                    width: 50,
                    height: 50,
                    borderRadius: '100%',
                    backgroundColor: "#374151",
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginRight: 12,
                    padding:5
                  }}>
                    <Text style={{
                      fontFamily: "Manrope",
                      fontSize: 11,
                      color: "#ffffff",
                      fontWeight: "600",
                    }}>
                      {item.symbol}
                    </Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{
                      fontFamily: "Manrope",
                      fontSize: 16,
                      color: "#ffffff",
                    }}>
                      {item.name}
                    </Text>
                  
                  </View>
                  {selectedNetwork.id === item.id && (
                    <FontAwesome name='check-circle' size={22} color='#755AE2' />
                  )}
                </TouchableOpacityFixed>
              )}
            />
          </View>
        </View>
      </Modal>

    </View>
  );
};

export default Receive;

const styles = StyleSheet.create({
  container: {
    margin: 10,
  },
  label: {
    fontSize: 14,
    color: "#f9fafb",
    marginBottom: 6,
  },
  textInput: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#0d0d0d",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 18,
    borderWidth: 1,
    borderColor: '#374151',
    color:"#fff",
    width: "100%",
  },
  bottomButtonContainer: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    paddingBottom: 40,
    backgroundColor: "#020202",
  },
  buyButton: {
    backgroundColor: '#755ae2',
    paddingVertical: 18,
    paddingHorizontal: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buyButtonText: {
    color: "white",
    textAlign: "center",
    fontSize: 14,
    fontFamily: "Manrope",
    fontWeight: 600,
    lineHeight: 24,
  },
});