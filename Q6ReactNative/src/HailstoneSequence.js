import { useState } from 'react';
import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';

const HailstoneSequence = () => {
  const [inputNumber, setInputNumber] = useState('');
  const [result, setResult] = useState('');

  const handleInputData = () => {
    let number = parseInt(inputNumber, 10);

    if (isNaN(number) || number <= 0) {
      Alert.alert('Error, please enter a valid positive integer');
      return;
    }

    let sequence = [number];
    while (number > 1) {
      if (number % 2 === 0) {
        number = number / 2;
      } else {
        number = number * 3 + 1;
      }
      sequence.push(number);
    }
    const sequenceString = sequence.join(', ');
    setResult(sequenceString);

    Alert.alert('Hailstone Sequence: ' + result);
  };
  return (
    <View>
      <Text style={styles.text}>Enter number for HailStoneSequence</Text>
      <TextInput
        style={styles.input}
        onChangeText={setInputNumber}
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

export default HailstoneSequence;
