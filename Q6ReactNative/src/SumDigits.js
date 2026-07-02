import { useState } from 'react';
import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';

const SumDigits = () => {
  const [inputNumber, setInputNumber] = useState('');
  const [result, setResult] = useState(null);

  const handleInputData = () => {
    const cleanNumber = inputNumber.trim();
    if (cleanNumber.length > 1) {
      // eslint-disable-next-line no-unused-vars
      const firstDigit = parseInt(cleanNumber[0]);
      // eslint-disable-next-line no-unused-vars
      const lastDigit = parseInt(cleanNumber[cleanNumber.length - 1]);

      Alert.alert('Last Degit + First Degit: ' + (firstDigit + lastDigit));
    } else {
      Alert.alert('Enter Number with 2 or more degits');
    }
  };
  return (
    <View>
      <Text style={styles.text}>Enter number with 2 or more degits</Text>
      <TextInput
        style={styles.input}
        onChangeText={setInputNumber}
        placeholder="Enter number with 2 or more degits"
        value={inputNumber}
        inputMode="numeric"
      />
      <Button title="Update" onPress={() => handleInputData()} />
    </View>
  );
};

const styles = StyleSheet.create({
  input: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
  },
  text: {
    margin: 12,
    fontSize: 20,
    fontWeight: 900,
    color: 'green',
  },
});

export default SumDigits;
