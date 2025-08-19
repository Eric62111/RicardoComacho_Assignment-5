import React from 'react';
import { TextInput, StyleSheet } from 'react-native';

export default function SearchBar({ value, onChange }) {
  return (
    <TextInput
      style={styles.input}
      placeholder="Search"
      value={value}
      onChangeText={onChange}
    />
  );
}

const styles = StyleSheet.create({
  input: { borderWidth: 1, 
    padding: 8, 
    borderRadius: 5, 
    marginBottom: 10 
  }
}
);