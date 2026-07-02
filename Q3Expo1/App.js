import React, { useState } from "react";
import { Text, Button, View } from "react-native";

export default () => {
  const [pressCount, setPressCount] = useState(0);
  return (
    <View style={{ alignItems: "center", marginTop: 100 }}>
      <Text>Tran Minh Nghia - 2231200019</Text>
      <Text>You've pressed the button: {pressCount} time(s)</Text>
      <Button title="Press me" onPress={() => setPressCount(pressCount + 1)} />
    </View>
  );
};
