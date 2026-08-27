import React from 'react';
import { Pressable, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';

interface CustomButtonProps {
  title: string;
  onPress: () => void;
  backgroundColor: string;
  textColor?: string;
  disabled?: boolean;
  disabledColor?: string;
  style?: ViewStyle;
}

/**
 * Componente Reutilizable: CustomButton
 * Cumple con el BONUS: Usar Pressable con feedback visual en iOS y Android.
 */
export const CustomButton: React.FC<CustomButtonProps> = ({
  title,
  onPress,
  backgroundColor,
  textColor = '#FFFFFF',
  disabled = false,
  disabledColor = '#9CA3AF',
  style,
}) => {
  const currentBgColor = disabled ? disabledColor : backgroundColor;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      // Feedback visual para Android (Efecto Ripple)
      android_ripple={{ color: 'rgba(255, 255, 255, 0.3)' }}
      // Feedback visual multiplataforma con opacity y micro-escala al presionar (iOS/Android)
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: currentBgColor },
        // Al presionar se achica ligeramente (scale 0.97) y baja opacidad
        pressed && !disabled && styles.pressedState,
        style,
      ]}
    >
      <Text style={[styles.buttonText, { color: textColor }]}>
        {title}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1, // Para que comparta espacio si está en una fila
  },
  pressedState: {
    opacity: 0.8,
    transform: [{ scale: 0.97 }],
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});
