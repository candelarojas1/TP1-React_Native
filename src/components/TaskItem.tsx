import React from 'react';
import { View, Text, StyleSheet, Pressable, Alert } from 'react-native';
import { Task } from '../types/todo';
import { ThemeColors } from '../types/theme';

interface TaskItemProps {
  task: Task;
  colors: ThemeColors;
  onToggleComplete: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

/**
 * Componente TaskItem
 * Representa cada fila de la FlatList.
 * - Tap simple: marca como completada / pendiente.
 * - Long press: dispara confirmación con Alert (Bonus) y elimina.
 */
export const TaskItem: React.FC<TaskItemProps> = ({
  task,
  colors,
  onToggleComplete,
  onDeleteTask,
}) => {
  // Manejador del Long Press con confirmación Alert (Bonus)
  const handleLongPress = () => {
    Alert.alert(
      'Eliminar tarea',
      `¿Estás seguro de eliminar "${task.title}"?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => onDeleteTask(task.id),
        },
      ]
    );
  };

  return (
    <Pressable
      onPress={() => onToggleComplete(task.id)}
      onLongPress={handleLongPress}
      // Feedback táctil al presionar
      android_ripple={{ color: colors.border }}
      style={({ pressed }) => [
        styles.container,
        {
          backgroundColor: colors.cardBackground,
          borderColor: colors.border,
        },
        pressed && styles.pressed,
      ]}
    >
      {/* Indicador Checkbox visual */}
      <View
        style={[
          styles.checkbox,
          {
            borderColor: task.completed ? colors.buttonPrimary : colors.textSecondary,
            backgroundColor: task.completed ? colors.buttonPrimary : 'transparent',
          },
        ]}
      >
        {task.completed && <Text style={styles.checkmark}>✓</Text>}
      </View>

      {/* Texto de la tarea */}
      <Text
        numberOfLines={2}
        style={[
          styles.title,
          { color: colors.textPrimary },
          task.completed && [styles.completedTitle, { color: colors.textSecondary }],
        ]}
      >
        {task.title}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 14,
    marginBottom: 10,
    borderWidth: 1,
  },
  pressed: {
    opacity: 0.75,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  title: {
    fontSize: 16,
    flex: 1,
  },
  completedTitle: {
    textDecorationLine: 'line-through',
  },
});
