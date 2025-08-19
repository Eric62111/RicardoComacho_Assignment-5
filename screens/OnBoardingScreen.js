import React, { useState, useContext } from 'react';
import { View, Text, TextInput, Button, Image, StyleSheet } from 'react-native';
import { AppContext } from '../context/Appcontext';

export default function OnBoardingScreen() {
  const { saveProfile } = useContext(AppContext);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleNext = () => {
    saveProfile({ name, email });
  };

  return (
    <View style={styles.container}>
      <Image source={require('../assets/image.png')} style={styles.logo} />
      <Text style={styles.header}>Welcome to Eric Wine & Dine</Text>
      <TextInput placeholder="Name" value={name} onChangeText={setName} style={styles.input} />
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={styles.input} />
      <Button title="Log in" onPress={handleNext} disabled={!name || !email} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  logo: { width: 250, 
    height: 250, 
    marginBottom: 20 
  },
  header: { fontSize: 24,
     marginBottom: 20, 
     textAlign: 'center' 
    },
  input: { borderWidth: 1, 
    padding: 10, 
    marginBottom: 10, 
    borderRadius: 5, 
    width: '100%' },
}
);