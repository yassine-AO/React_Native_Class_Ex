import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Button, FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';
import { fetchRemoteTasks } from '../../services/api';
import { getCachedTasks, initializeDatabase, upsertTasks } from '../../services/database';

const TodoListFetchScreen = ({ navigation }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const loadTasks = async ({ isRefresh } = {}) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    setError(null);
    try {
      const remoteTasks = await fetchRemoteTasks();
      setTasks(remoteTasks);
      await upsertTasks(remoteTasks);
    } catch (err) {
      console.warn('Remote fetch failed', err);
      setError('Failed to fetch remote tasks. Showing offline cache.');
      const cached = await getCachedTasks();
      setTasks(cached);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    const bootstrap = async () => {
      try {
        await initializeDatabase();
      } catch (dbError) {
        Alert.alert('Database error', 'Failed to initialize offline cache.');
        console.error('SQLite init failed', dbError);
      }
      loadTasks();
    };

    bootstrap();
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.subtitle}>{item.completed ? 'Completed' : 'Pending'}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>TP7 - Remote Tasks</Text>
      <Text style={styles.copy}>
        This screen fetches tasks from a remote API and stores them locally using SQLite to support offline
        mode.
      </Text>
      {loading ? (
        <ActivityIndicator color="#38bdf8" size="large" style={styles.indicator} />
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => loadTasks({ isRefresh: true })} />}
          ListEmptyComponent={<Text style={styles.empty}>No tasks available.</Text>}
        />
      )}
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Button title="View Offline Cache" onPress={() => navigation.navigate('OfflineTasks')} />
    </View>
  );
};

const styles = StyleSheet.create({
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
  copy: {
    fontSize: 15,
    color: '#cbd5f5',
    marginBottom: 20,
  },
  indicator: {
    marginTop: 32,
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
    marginTop: 24,
  },
  error: {
    color: '#f87171',
    marginTop: 12,
  },
});

export default TodoListFetchScreen;
