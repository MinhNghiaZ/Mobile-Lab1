import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';

import { useState } from 'react';

const FindMiniums = () => {
  const [formData, setFormData] = useState({
    number1: '',
    number2: '',
    number3: '',
  });

  const handleInputData = (key, value) => {
    setFormData(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleCal = () => {
    const { number1, number2, number3 } = formData;
    const n1 = parseInt(number1);
    const n2 = parseInt(number2);
    const n3 = parseInt(number3);
    const smallestNum = Math.min(n1, n2, n3);
    Alert.alert('Minium number: ' + smallestNum);
  };

  return (
    <View>
      <Text style={styles.text}>Enter 3 Numbers</Text>
      <TextInput
        style={styles.input}
        onChangeText={text => handleInputData('number1', text)}
        value={formData.number1}
      />
      <TextInput
        style={styles.input}
        onChangeText={text => handleInputData('number2', text)}
        value={formData.number2}
      />
      <TextInput
        style={styles.input}
        onChangeText={text => handleInputData('number3', text)}
        value={formData.number3}
      />
      <Button title="Update" onPress={() => handleCal()} />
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

export default FindMiniums;
