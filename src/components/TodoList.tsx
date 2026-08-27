import React, { useState, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
  Pressable,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Task, FilterType } from '../types/todo';
import { ThemeColors } from '../types/theme';
import { TaskItem } from './TaskItem';

const ASYNC_STORAGE_KEY = '@todo_tasks_key_v1';

interface TodoListProps {
  colors: ThemeColors;
  isDarkMode: boolean;
}

/**
 * Componente Principal: TodoList (Ejercicio 02 - B)
 * Maneja el estado local de tareas, persistencia en AsyncStorage,
 * input de adición con validación .trim(), filtros y listado con FlatList.
 */
export const TodoList: React.FC<TodoListProps> = ({ colors, isDarkMode }) => {
  // 1. Estado local de las tareas
  const [tasks, setTasks] = useState<Task[]>([]);
  
  // 2. Estado del texto del TextInput
  const [inputText, setInputText] = useState<string>('');

  // 3. Estado del filtro activo ('all' | 'active' | 'completed')
  const [filter, setFilter] = useState<FilterType>('all');

  // 4. Bandera para verificar que la lectura inicial de AsyncStorage finalizó
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  // --- PERSISTENCIA: Lectura inicial desde AsyncStorage ---
  useEffect(() => {
    const loadTasksFromStorage = async () => {
      try {
        const savedData = await AsyncStorage.getItem(ASYNC_STORAGE_KEY);
        if (savedData !== null) {
          setTasks(JSON.parse(savedData));
        }
      } catch (error) {
        console.error('Error al cargar tareas desde AsyncStorage:', error);
      } finally {
        setIsLoaded(true); // Habilitamos la escritura para no sobreescribir con array vacío
      }
    };

    loadTasksFromStorage();
  }, []);

  // --- PERSISTENCIA: Guardado automático cuando 'tasks' cambia ---
  useEffect(() => {
    if (!isLoaded) return; // Esperar a que la carga inicial termine

    const saveTasksToStorage = async () => {
      try {
        await AsyncStorage.setItem(ASYNC_STORAGE_KEY, JSON.stringify(tasks));
      } catch (error) {
        console.error('Error al guardar tareas en AsyncStorage:', error);
      }
    };

    saveTasksToStorage();
  }, [tasks, isLoaded]);

  // --- ACCIÓN: Agregar Tarea ---
  const handleAddTask = () => {
    const trimmedTitle = inputText.trim();
    // Criterio de Aceptación: No agregar tareas vacías
    if (trimmedTitle === '') return;

    const newTask: Task = {
      id: Date.now().toString() + Math.random().toString(36).substring(2, 9),
      title: trimmedTitle,
      completed: false,
      createdAt: Date.now(),
    };

    setTasks(prev => [newTask, ...prev]);
    setInputText(''); // Limpiar input
  };

  // --- ACCIÓN: Alternar estado Completada / Pendiente ---
  const handleToggleComplete = (id: string) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // --- ACCIÓN: Eliminar Tarea ---
  const handleDeleteTask = (id: string) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  // --- CÁLCULOS: Filtro y Contadores ---
  const filteredTasks = useMemo(() => {
    switch (filter) {
      case 'active':
        return tasks.filter(t => !t.completed);
      case 'completed':
        return tasks.filter(t => t.completed);
      case 'all':
      default:
        return tasks;
    }
  }, [tasks, filter]);

  const totalCount = tasks.length;
  const completedCount = useMemo(() => tasks.filter(t => t.completed).length, [tasks]);

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.container}>
        {/* Input para agregar tarea */}
        <View style={styles.inputRow}>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: colors.cardBackground,
                color: colors.textPrimary,
                borderColor: colors.border,
              },
            ]}
            placeholder="Escribe una nueva tarea..."
            placeholderTextColor={colors.textSecondary}
            value={inputText}
            onChangeText={setInputText}
            onSubmitEditing={handleAddTask}
            returnKeyType="done"
          />
          <Pressable
            onPress={handleAddTask}
            style={({ pressed }) => [
              styles.addButton,
              { backgroundColor: colors.buttonPrimary },
              pressed && { opacity: 0.8 },
            ]}
          >
            <Text style={styles.addButtonText}>+</Text>
          </Pressable>
        </View>

        {/* Resumen de contadores (Total / Completadas) */}
        <View style={styles.counterRow}>
          <Text style={[styles.counterText, { color: colors.textSecondary }]}>
            Total: <Text style={{ color: colors.textPrimary, fontWeight: 'bold' }}>{totalCount}</Text>
          </Text>
          <Text style={[styles.counterText, { color: colors.textSecondary }]}>
            Completadas: <Text style={{ color: colors.buttonPrimary, fontWeight: 'bold' }}>{completedCount}</Text>
          </Text>
        </View>

        {/* Botones de Filtro (Todas, Activas, Completadas) */}
        <View style={styles.filterRow}>
          {(['all', 'active', 'completed'] as FilterType[]).map(f => {
            const isActive = filter === f;
            const labels: Record<FilterType, string> = {
              all: 'Todas',
              active: 'Activas',
              completed: 'Completadas',
            };

            return (
              <Pressable
                key={f}
                onPress={() => setFilter(f)}
                style={[
                  styles.filterTab,
                  {
                    backgroundColor: isActive ? colors.buttonPrimary : colors.cardBackground,
                    borderColor: colors.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.filterTabText,
                    { color: isActive ? '#FFFFFF' : colors.textPrimary },
                  ]}
                >
                  {labels[f]}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Listado con FlatList optimizado */}
        <FlatList
          data={filteredTasks}
          keyExtractor={item => item.id} // keyExtractor estable
          renderItem={({ item }) => (
            <TaskItem
              task={item}
              colors={colors}
              onToggleComplete={handleToggleComplete}
              onDeleteTask={handleDeleteTask}
            />
          )}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                {isLoaded
                  ? 'No hay tareas en esta categoría'
                  : 'Cargando tareas desde almacenamiento...'}
              </Text>
            </View>
          }
          contentContainerStyle={{ paddingBottom: 20 }}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  inputRow: {
    flexDirection: 'row',
    marginBottom: 16,
    gap: 10,
  },
  input: {
    flex: 1,
    height: 52,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 16,
    fontSize: 16,
  },
  addButton: {
    width: 52,
    height: 52,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: -2,
  },
  counterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
    paddingHorizontal: 4,
  },
  counterText: {
    fontSize: 14,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  filterTab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
  },
  filterTabText: {
    fontSize: 13,
    fontWeight: '600',
  },
  emptyContainer: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 15,
    fontStyle: 'italic',
  },
});
