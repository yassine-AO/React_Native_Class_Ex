import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const DetailsScreen = ({ route }) => {
  const { itemId, description } = route.params ?? {};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>TP4 - Details Screen</Text>
      <Text style={styles.content}>Item ID: {itemId ?? 'N/A'}</Text>
      <Text style={styles.content}>Description: {description ?? 'No description provided.'}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 22,
    color: '#bfdbfe',
    fontWeight: '700',
    marginBottom: 12,
  },
  content: {
    fontSize: 16,
    color: '#e2e8f0',
    marginBottom: 8,
  },
});

export default DetailsScreen;
