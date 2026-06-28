import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { TodoList } from "./src/components/TodoList";
import { useTodos } from "./src/hooks/useTodos";

export default function App() {
  const [draft, setDraft] = useState("");
  const { todos, addTodo, toggleTodo, deleteTodo, loading } = useTodos();

  const handleAddTodo = () => {
    addTodo(draft);
    setDraft("");
  };

  const addDisabled = draft.trim().length === 0;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />

      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>ConductorTodo</Text>
          <Text style={styles.title}>Tasks for today</Text>
          <Text style={styles.subtitle}>
            Capture tasks, mark them complete, and keep them on-device.
          </Text>
        </View>

        <View style={styles.inputRow}>
          <TextInput
            onChangeText={setDraft}
            onSubmitEditing={handleAddTodo}
            placeholder="Add a todo"
            placeholderTextColor="#94a3b8"
            returnKeyType="done"
            style={styles.input}
            value={draft}
          />

          <Pressable
            disabled={addDisabled}
            onPress={handleAddTodo}
            style={[styles.addButton, addDisabled && styles.addButtonDisabled]}
          >
            <Text style={styles.addButtonLabel}>Add</Text>
          </Pressable>
        </View>

        <Text style={styles.countLabel}>
          {todos.length} {todos.length === 1 ? "task" : "tasks"}
        </Text>

        <View style={styles.listContainer}>
          {loading ? (
            <View style={styles.loadingState}>
              <ActivityIndicator color="#2563eb" size="large" />
              <Text style={styles.loadingText}>Loading todos...</Text>
            </View>
          ) : (
            <TodoList
              todos={todos}
              onDelete={deleteTodo}
              onToggle={toggleTodo}
            />
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: "#f8fafc",
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  header: {
    marginBottom: 24,
  },
  eyebrow: {
    color: "#2563eb",
    fontSize: 14,
    fontWeight: "700",
    letterSpacing: 1,
    marginBottom: 8,
    textTransform: "uppercase",
  },
  title: {
    color: "#0f172a",
    fontSize: 32,
    fontWeight: "800",
    marginBottom: 8,
  },
  subtitle: {
    color: "#475569",
    fontSize: 16,
    lineHeight: 22,
  },
  inputRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 12,
  },
  input: {
    backgroundColor: "#ffffff",
    borderColor: "#cbd5e1",
    borderRadius: 14,
    borderWidth: 1,
    color: "#0f172a",
    flex: 1,
    fontSize: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  addButton: {
    alignItems: "center",
    backgroundColor: "#2563eb",
    borderRadius: 14,
    justifyContent: "center",
    minWidth: 84,
    paddingHorizontal: 18,
  },
  addButtonDisabled: {
    backgroundColor: "#93c5fd",
  },
  addButtonLabel: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
  },
  countLabel: {
    color: "#64748b",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 16,
  },
  listContainer: {
    flex: 1,
  },
  loadingState: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
  },
  loadingText: {
    color: "#64748b",
    fontSize: 15,
    marginTop: 12,
  },
});
