import { FlatList, StyleSheet, Text, View } from "react-native";

import { Todo } from "../types";
import { TodoItem } from "./TodoItem";

type TodoListProps = {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

export const TodoList = ({ todos, onToggle, onDelete }: TodoListProps) => {
  return (
    <FlatList
      contentContainerStyle={[
        styles.content,
        todos.length === 0 && styles.emptyContent,
      ]}
      data={todos}
      keyExtractor={(item) => item.id}
      ListEmptyComponent={
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>No todos yet</Text>
          <Text style={styles.emptyText}>Add your first task above.</Text>
        </View>
      }
      renderItem={({ item }) => (
        <TodoItem todo={item} onDelete={onDelete} onToggle={onToggle} />
      )}
      showsVerticalScrollIndicator={false}
    />
  );
};

const styles = StyleSheet.create({
  content: {
    paddingBottom: 24,
  },
  emptyContent: {
    flexGrow: 1,
    justifyContent: "center",
  },
  emptyState: {
    alignItems: "center",
    paddingHorizontal: 24,
  },
  emptyTitle: {
    color: "#0f172a",
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 8,
  },
  emptyText: {
    color: "#64748b",
    fontSize: 15,
    textAlign: "center",
  },
});
