import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  SafeAreaView,
} from 'react-native';
import { useTodos, Todo } from './hooks/useTodos';

export default function App() {
  const [inputText, setInputText] = useState<string>('');
  const { todos, addTodo, toggleTodo, removeTodo } = useTodos();

  const handleAdd = () => {
    if (inputText.trim()) {
      addTodo(inputText);
      setInputText('');
    }
  };

const renderItem = ({ item }: { item: Todo }) => (
  <View style={[styles.todoItem, item.completed && styles.todoItemCompleted]}>
    <TouchableOpacity
      style={styles.todoTextArea}
      onPress={() => toggleTodo(item.id)}
      onLongPress={() => removeTodo(item.id)}
    >
      <View style={{ justifyContent: 'center' }}>
        <Text style={[styles.todoText, item.completed && styles.todoTextCompleted]}>
          {item.text}
        </Text>
        {item.completed && (
          <View
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              height: 2,
              backgroundColor: '#555555',
            }}
          />
        )}
      </View>
    </TouchableOpacity>

    <TouchableOpacity
      style={styles.deleteButton}
      onPress={() => removeTodo(item.id)}
    >
      <Text style={styles.deleteButtonText}>✕</Text>
    </TouchableOpacity>
  </View>
);


  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Simple Todo</Text>
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Add a new task"
          value={inputText}
          onChangeText={setInputText}
        />
        <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={todos}
        extraData={todos}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#3F51B5',
    paddingVertical: 16,
    alignItems: 'center',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 16,
    gap: 10,
  },
  input: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 6,
    fontSize: 16,
  },
  addButton: {
    backgroundColor: '#00A86B',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    borderRadius: 6,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  listContainer: {
    paddingHorizontal: 16,
    gap: 8,
  },
  todoItem: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  backgroundColor: '#FFFFFF',
  paddingVertical: 12,
  paddingHorizontal: 16,
  borderRadius: 6,
  },
  todoItemCompleted: {
    backgroundColor: '#EAECEF',
  },
  todoText: {
    fontSize: 16,
    color: '#000000',
  },
  todoTextCompleted: {
    textDecorationLine: 'line-through',
    textDecorationStyle: 'solid',
    color: '#888888',
  },

  todoTextArea: {
    flex: 1,
    paddingVertical: 4,
    marginRight: 12,
  },

  deleteButton: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 4,
    backgroundColor: '#FF4D4F',
  },
  deleteButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },

});