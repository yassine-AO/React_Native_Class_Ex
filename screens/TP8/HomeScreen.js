import React, { useState } from 'react';
import { ActivityIndicator, Button, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import AppBar from '../../components/AppBar';
import { useFirebaseAuth } from '../../context/FirebaseAuthContext';
import { useTheme } from '../../context/ThemeContext';

const HomeScreen = () => {
  const { tasks, addTask, setTaskCompleted, user, loading } = useFirebaseAuth();
  const { theme, toggleTheme } = useTheme();
  const [title, setTitle] = useState('');
  const [saving, setSaving] = useState(false);

  const handleAddTask = async () => {
    if (!title.trim()) {
      return;
    }
    try {
      setSaving(true);
      await addTask(title.trim());
      setTitle('');
    } catch (error) {
      console.error('Failed to add task', error);
    } finally {
      setSaving(false);
    }
  };

  const toggleTask = async (task) => {
    try {
      await setTaskCompleted(task.id, !task.completed);
    } catch (error) {
      console.error('Failed to toggle task', error);
    }
  };

  const isDark = theme === 'dark';

  return (
    <View style={[styles.container, isDark ? styles.darkBackground : styles.lightBackground]}>
      <AppBar
        title="TP8 - Firebase Tasks"
        subtitle="Tasks are synced with Firestore for the authenticated user."
      />
      {!user ? (
        <View style={styles.center}>
          <Text style={[styles.info, isDark ? styles.darkText : styles.lightText]}>
            Sign in to view and manage your tasks.
          </Text>
        </View>
      ) : loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#38bdf8" />
        </View>
      ) : (
        <View style={styles.content}>
          <View style={styles.themeRow}>
            <Text style={[styles.themeLabel, isDark ? styles.darkText : styles.lightText]}>
              Theme: {theme.toUpperCase()}
            </Text>
            <Button title="Toggle Theme" onPress={toggleTheme} />
          </View>
          <View style={styles.inputRow}>
            <TextInput
              style={[styles.input, isDark ? styles.inputDark : styles.inputLight]}
              placeholder="New task title"
              placeholderTextColor={isDark ? '#94a3b8' : '#475569'}
              value={title}
              onChangeText={setTitle}
            />
            <Button title={saving ? 'Saving…' : 'Add'} onPress={handleAddTask} disabled={saving} />
          </View>
          <FlatList
            data={tasks}
            keyExtractor={(item) => item.id}
            ListEmptyComponent={
              <Text style={[styles.info, isDark ? styles.darkText : styles.lightText]}>
                No tasks yet. Add one above!
              </Text>
            }
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[styles.card, isDark ? styles.cardDark : styles.cardLight]}
                onPress={() => toggleTask(item)}
              >
                <Text style={[styles.cardTitle, isDark ? styles.darkTextStrong : styles.lightTextStrong]}>
                  {item.title}
                </Text>
                <Text style={[styles.cardSubtitle, item.completed ? styles.completed : styles.pending]}>
                  {item.completed ? 'Completed' : 'Pending'}
                </Text>
              </TouchableOpacity>
            )}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  darkBackground: {
    backgroundColor: '#020617',
  },
  lightBackground: {
    backgroundColor: '#f8fafc',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  content: {
    flex: 1,
    padding: 24,
    gap: 16,
  },
  themeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  themeLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  inputRow: {
    flexDirection: 'row',
    gap: 12,
  },
  input: {
    flex: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
  },
  inputDark: {
    backgroundColor: '#0f172a',
    color: '#e2e8f0',
    borderWidth: 1,
    borderColor: '#334155',
  },
  inputLight: {
    backgroundColor: '#e2e8f0',
    color: '#0f172a',
  },
  card: {
    padding: 18,
    borderRadius: 14,
    marginBottom: 12,
  },
  cardDark: {
    backgroundColor: '#0f172a',
  },
  cardLight: {
    backgroundColor: '#e2e8f0',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  cardSubtitle: {
    marginTop: 6,
    fontSize: 14,
  },
  completed: {
    color: '#22c55e',
  },
  pending: {
    color: '#f97316',
  },
  info: {
    textAlign: 'center',
    fontSize: 16,
  },
  darkText: {
    color: '#cbd5f5',
  },
  lightText: {
    color: '#1f2937',
  },
  darkTextStrong: {
    color: '#f8fafc',
  },
  lightTextStrong: {
    color: '#111827',
  },
});

export default HomeScreen;
