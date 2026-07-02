import React from 'react';
import { ScrollView, StatusBar, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import EmployeeForm from './src/EmployeeForm';
import SumDigits from './src/SumDigits';
import FindMiniums from './src/FindMiniums';
import HailstoneSequence from './src/HailstoneSequence';
function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView style={styles.container}>
        <ScrollView>
          <EmployeeForm />
          <SumDigits />
          <FindMiniums />
          <HailstoneSequence />
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});

export default App;
