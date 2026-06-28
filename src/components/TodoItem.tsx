import { Pressable, StyleSheet, Text, View } from "react-native";

import { Todo } from "../types";

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

export const TodoItem = ({ todo, onToggle, onDelete }: TodoItemProps) => {
  return (
    <View style={styles.row}>
      <Pressable
        accessibilityRole="checkbox"
        accessibilityState={{ checked: todo.completed }}
        onPress={() => onToggle(todo.id)}
        style={[styles.checkbox, todo.completed && styles.checkboxChecked]}
      >
        <Text style={styles.checkboxLabel}>{todo.completed ? "X" : ""}</Text>
      </Pressable>

      <Text style={[styles.text, todo.completed && styles.textCompleted]}>
        {todo.text}
      </Text>

      <Pressable onPress={() => onDelete(todo.id)} style={styles.deleteButton}>
        <Text style={styles.deleteLabel}>Delete</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderRadius: 14,
    flexDirection: "row",
    gap: 12,
    marginBottom: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  checkbox: {
    alignItems: "center",
    borderColor: "#0f172a",
    borderRadius: 10,
    borderWidth: 2,
    height: 28,
    justifyContent: "center",
    width: 28,
  },
  checkboxChecked: {
    backgroundColor: "#dbeafe",
  },
  checkboxLabel: {
    color: "#0f172a",
    fontSize: 15,
    fontWeight: "700",
  },
  text: {
    color: "#0f172a",
    flex: 1,
    fontSize: 16,
  },
  textCompleted: {
    color: "#64748b",
    textDecorationLine: "line-through",
  },
  deleteButton: {
    backgroundColor: "#fee2e2",
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  deleteLabel: {
    color: "#b91c1c",
    fontSize: 13,
    fontWeight: "600",
  },
});
