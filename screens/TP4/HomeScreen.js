import React from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

const HomeScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>TP4 - Home Screen</Text>
      <Text style={styles.paragraph}>
        This screen lives inside a bottom tab navigator and demonstrates how stack navigation can push
        additional details.
      </Text>
      <Button
        title="Open Details (Stack)"
        onPress={() =>
          navigation.navigate('Details', {
            itemId: Math.floor(Math.random() * 1000),
            description: 'Generated item from Home screen',
          })
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#111827',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    color: '#f9fafb',
    fontWeight: '700',
    marginBottom: 12,
  },
  paragraph: {
    fontSize: 16,
    color: '#d1d5db',
    marginBottom: 20,
  },
});

export default HomeScreen;
