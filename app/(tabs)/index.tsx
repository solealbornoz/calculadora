import { BlurView } from 'expo-blur';
import React, { useState } from 'react';
import {
  ImageBackground,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function App() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');

  const handlePress = (value) => {
    if (value === 'C') {
      setInput('');
      setResult('');
      return;
    }

    if (value === '⌫') {
      setInput((prev) => {
        const newVal = prev.slice(0, -1);
        try {
          if (newVal && /^[0-9+\-*/.]+$/.test(newVal)) {
            setResult(eval(newVal).toString());
          } else {
            setResult('');
          }
        } catch {
          setResult('');
        }
        return newVal;
      });
      return;
    }

    if (value === '=') {
      try {
        // Permite operaciones válidas: numero [operador numero]...
        if (/^[0-9]+(\.?[0-9]*)?([+\-*/][0-9]+(\.?[0-9]*)?)*$/.test(input)) {
          setResult(eval(input).toString());
        } else {
          setResult('Error');
        }
      } catch {
        setResult('Error');
      }
      return;
    }

    // Normalización de símbolos
    let newValue = value;
    if (value === '×') newValue = '*';
    if (value === '÷') newValue = '/';

    setInput((prev) => {
      let updated = prev + newValue;

      // 🚫 No permitir múltiples puntos seguidos
      if (/\.{2,}/.test(updated)) return prev;

      // 🚫 No permitir ceros al inicio (excepto "0.")
      if (/^0{2,}/.test(updated)) return prev;

      // 🚫 No permitir operadores al inicio (excepto "-" para negativos)
      if (/^[+*/]/.test(updated)) return prev;

      // 🚫 No permitir más de un operador seguido
      if (/[+\-*/]{2,}/.test(updated)) return prev;

      // 🚫 No permitir más de un punto en el mismo número
      const parts = updated.split(/[-+*/]/);
      if (parts.some((p) => (p.match(/\./g) || []).length > 1)) return prev;

      return updated;
    });
  };

  const buttons = [
    ['C', '⌫', '÷'],
    ['7', '8', '9', '×'],
    ['4', '5', '6', '-'],
    ['1', '2', '3', '+'],
    ['0', '.', '='],
  ];

  return (
    <ImageBackground
      source={require('../../assets/images/roses.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.container}>
        <BlurView intensity={60} tint="light" style={styles.display}>
          <Text style={styles.secondaryText} numberOfLines={1}>
            {input}
          </Text>
          <Text style={styles.primaryText} numberOfLines={2}>
            {result}
          </Text>
        </BlurView>

        <View style={styles.buttonsContainer}>
          {buttons.map((row, rowIndex) => (
            <View key={rowIndex} style={styles.row}>
              {row.map((btn, i) => (
                <TouchableOpacity
                  key={btn + i}
                  style={[
                    styles.button,
                    (btn === 'C' || btn === '⌫' || btn === '=') && styles.ovalButton,
                    ['+', '-', '×', '÷', '='].includes(btn)
                      ? styles.blueButton
                      : styles.grayButton,
                  ]}
                  onPress={() => handlePress(btn)}
                >
                  <Text style={styles.buttonText}>{btn}</Text>
                </TouchableOpacity>
              ))}
            </View>
          ))}
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: 10,
  },
  display: {
    margin: 10,
    padding: 20,
    borderRadius: 20,
    overflow: 'hidden',
  },
  secondaryText: {
    fontSize: 24,
    color: 'white',
    textAlign: 'right',
  },
  primaryText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'right',
  },
  buttonsContainer: {
    marginBottom: 100,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 6,
  },
  button: {
    width: 70,
    height: 70,
    borderRadius: 35,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 5,
  },
  ovalButton: {
    width: 110,
    borderRadius: 35,
  },
  buttonText: {
    fontSize: 28,
    color: '#fff',
  },
  grayButton: {
    backgroundColor: '#d4d4d2',
  },
  blueButton: {
    backgroundColor: '#3a67ff',
  },
});
