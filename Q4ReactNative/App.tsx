import React from "react";
import {ScrollView, Text} from "react-native";
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import data from './data';
import Square from './Square';
import styles from "./style";

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <Text>Tran Minh Nghia - 2231200019</Text> 
        <ScrollView style={styles.container}>
          {data.map((item, index) => (
            <Square key={item} text={`Square ${index + 1}`} />
          ))}
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}