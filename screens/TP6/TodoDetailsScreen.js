import React from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { selectTaskById, toggleTask } from '../../store/todosSlice';

const TodoDetailsScreen = ({ route, navigation }) => {
  const { id } = route.params ?? {};
  const task = useSelector((state) => selectTaskById(state, id));
  const dispatch = useDispatch();

  if (!task) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Task not found</Text>
        <Button title="Go back" onPress={() => navigation.goBack()} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{task.title}</Text>
      <Text style={styles.description}>{task.description || 'No description provided.'}</Text>
      <Text style={styles.status}>
        Status: {task.completed ? 'Completed ✅' : 'Pending ⏳'}
      </Text>
      <Button title="Toggle status" onPress={() => dispatch(toggleTask(task.id))} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#020617',
    justifyContent: 'center',
  },
  title: {
    fontSize: 26,
    color: '#cbd5f5',
    fontWeight: '700',
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    color: '#94a3b8',
    marginBottom: 20,
  },
  status: {
    fontSize: 18,
    color: '#60a5fa',
    marginBottom: 24,
  },
});

export default TodoDetailsScreen;
