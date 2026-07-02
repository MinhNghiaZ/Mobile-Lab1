import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';

import { useState } from 'react';

const EmployeeForm = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    age: '',
    occupation: '',
  });

  const handleInputData = (key, value) => {
    setFormData(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleUpdate = () => {
    const { fullName, age, occupation } = formData;

    Alert.alert(
      'Update success Name: ' +
        fullName +
        ', age: ' +
        age +
        ', occupation: ' +
        occupation,
    );
  };

  return (
    <View>
      <Text style={styles.text}>Enter Employee Info - Tran Minh Nghia</Text>
      <TextInput
        style={styles.input}
        onChangeText={text => handleInputData('fullName', text)}
        placeholder="FullName"
        value={formData.fullName}
      />
      <TextInput
        style={styles.input}
        onChangeText={text => handleInputData('age', text)}
        placeholder="age"
        value={formData.age}
      />
      <TextInput
        style={styles.input}
        onChangeText={text => handleInputData('occupation', text)}
        placeholder="Occupation"
        value={formData.occupation}
      />
      <Button title="Update" onPress={() => handleUpdate()} />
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

export default EmployeeForm;
