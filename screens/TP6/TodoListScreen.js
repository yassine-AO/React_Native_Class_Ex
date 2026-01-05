import React, { useState } from 'react';
import { Button, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { addTask, selectTasks, toggleTask } from '../../store/todosSlice';

const TodoListScreen = ({ navigation }) => {
  const tasks = useSelector(selectTasks);
  const dispatch = useDispatch();
  const [title, setTitle] = useState('');

  const handleAdd = () => {
    if (!title.trim()) {
      return;
    }
    dispatch(addTask(title.trim()));
    setTitle('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>TP6 - Shared Todo List</Text>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Add new task"
          value={title}
          onChangeText={setTitle}
        />
        <Button title="Add" onPress={handleAdd} />
      </View>
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.card, item.completed && styles.completedCard]}
            onPress={() => navigation.navigate('TodoDetails', { id: item.id })}
            onLongPress={() => dispatch(toggleTask(item.id))}
          >
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.subtitle}>{item.completed ? 'Completed' : 'Pending'}</Text>
          </TouchableOpacity>
        )}
      />
      <Text style={styles.helper}>
        Tap to view details (stack navigation). Long press to toggle completion directly via Redux.
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#0c111f',
  },
  heading: {
    fontSize: 24,
    color: '#e0e7ff',
    fontWeight: '700',
    marginBottom: 16,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 12,
  },
  input: {
    flex: 1,
    backgroundColor: '#111827',
    color: '#e2e8f0',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
  },
  card: {
    backgroundColor: '#111827',
    padding: 18,
    borderRadius: 14,
    marginBottom: 12,
  },
  completedCard: {
    borderWidth: 1,
    borderColor: '#22c55e',
  },
  title: {
    fontSize: 18,
    color: '#f8fafc',
    fontWeight: '600',
  },
  subtitle: {
    fontSize: 14,
    color: '#94a3b8',
    marginTop: 4,
  },
  helper: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 12,
  },
});

export default TodoListScreen;
