import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { Todo } from "../types";

const STORAGE_KEY = "conductor.todo.items";

const createTodo = (text: string): Todo => ({
  id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
  text,
  completed: false,
  createdAt: Date.now(),
});

const normalizeTodo = (todo: Todo | (Omit<Todo, "createdAt"> & { createdAt: string })) => ({
  ...todo,
  createdAt:
    typeof todo.createdAt === "number"
      ? todo.createdAt
      : new Date(todo.createdAt).getTime(),
});

export const useTodos = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const loadTodos = async () => {
      try {
        const storedTodos = await AsyncStorage.getItem(STORAGE_KEY);

        if (!active || !storedTodos) {
          return;
        }

        const parsedTodos = JSON.parse(storedTodos) as Todo[];
        setTodos(
          Array.isArray(parsedTodos) ? parsedTodos.map(normalizeTodo) : []
        );
      } catch (error) {
        console.warn("Failed to load todos", error);
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadTodos();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (loading) {
      return;
    }

    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(todos)).catch((error) => {
      console.warn("Failed to persist todos", error);
    });
  }, [loading, todos]);

  const addTodo = (text: string) => {
    const trimmedText = text.trim();

    if (!trimmedText) {
      return;
    }

    setTodos((currentTodos) => [createTodo(trimmedText), ...currentTodos]);
  };

  const toggleTodo = (id: string) => {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((currentTodos) =>
      currentTodos.filter((todo) => todo.id !== id)
    );
  };

  return {
    todos,
    addTodo,
    toggleTodo,
    deleteTodo,
    loading,
  };
};
