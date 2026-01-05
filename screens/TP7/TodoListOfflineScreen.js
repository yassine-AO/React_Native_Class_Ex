import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import { getCachedTasks } from '../../services/database';

const TodoListOfflineScreen = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCached = async () => {
      try {
        const cached = await getCachedTasks();
        setTasks(cached);
      } catch (error) {
        console.error('Failed to read cached tasks', error);
      } finally {
        setLoading(false);
      }
    };

    loadCached();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#38bdf8" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>TP7 - Offline Cache</Text>
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text style={styles.empty}>No cached tasks available.</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.subtitle}>{item.completed ? 'Completed' : 'Pending'}</Text>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#020617',
  },
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#020617',
  },
  heading: {
    fontSize: 24,
    fontWeight: '700',
    color: '#bae6fd',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#0f172a',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  title: {
    color: '#e2e8f0',
    fontSize: 16,
    fontWeight: '600',
  },
  subtitle: {
    marginTop: 6,
    color: '#94a3b8',
  },
  empty: {
    color: '#94a3b8',
    textAlign: 'center',
    marginTop: 32,
  },
});

export default TodoListOfflineScreen;
