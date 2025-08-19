import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';

export default function Hero() {
  return (
    <ScrollView style={{ padding: 10 }}>
      <View style={styles.topRow}>
        <View style={styles.textContainer}>
          <Text style={styles.title}>Eric Wine & Dine</Text>
          <Text style={styles.subtitle}>
            Experience fine dining like never before, with amazing Guyanese cuisine dishes. Why wait? Let's Eat!
          </Text>
        </View>
        <Image
          source={require('../assets/image.png')}
          style={styles.heroImage}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  textContainer: {
    flex: 1,
    paddingRight: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
  },
  heroImage: {
    width: 100,
    height: 100,
    resizeMode: 'cover',
    borderRadius: 8,
  },
});
