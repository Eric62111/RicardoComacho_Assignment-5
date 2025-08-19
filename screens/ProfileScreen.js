import React, { useContext, useState } from 'react';
import { View, TextInput, Button, StyleSheet, Text, Image } from 'react-native';
import { AppContext } from '../context/Appcontext';

export default function ProfileScreen() {
  const { profile, saveProfile, logout } = useContext(AppContext);
  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);

  const handleSave = () => {
    saveProfile({ name, email });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image
          source={
            profile.image
              ? { uri: profile.image }
              : require('../assets/snack-icon.png')
          }
          style={styles.profileImage}
        />
        <Text style={styles.title}>Your Profile</Text>
      </View>

      <TextInput value={name} onChangeText={setName} style={styles.input} placeholder="Name" />
      <TextInput
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        placeholder="Email"
        keyboardType="email-address"
      />
      <Button title="Save Changes" onPress={handleSave} />
      <Button title="Log Out" color="red" onPress={logout} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  profileImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 15,
  },
  title: { fontSize: 24, 
    fontWeight: 'bold' 
  },
  input: { borderWidth: 1, 
    padding: 10, 
    marginBottom: 10, 
    borderRadius: 5 
  },
}
);
