import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function MenuCategories() {
  return (
    <View style={styles.container}>
      <Text>Breakfast - Mains - Desserts - Special</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginVertical: 10, alignItems: 'center' }
});
