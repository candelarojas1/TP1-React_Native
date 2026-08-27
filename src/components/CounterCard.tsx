import React, { useState } from 'react';
import { View, Text, SafeAreaView, StatusBar } from 'react-native';
import { useThemeStyles } from '../hooks/useThemeStyles';
import { CustomButton } from './CustomButton';

/**
 * Componente Principal: CounterCard (Ejercicio 01 - A)
 * Implementa el contador con +1, Reset, Toggle de tema y bonuses opcionales.
 */
export const CounterCard: React.FC = () => {
  // 1. Estado local para el contador (inicia en 0)
  const [count, setCount] = useState<number>(0);

  // 2. Estado local para el tema (false = claro, true = oscuro)
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);

  // 3. Custom Hook que provee colores y estilos dinámicos segun el tema
  const { colors, styles } = useThemeStyles(isDarkMode);

  // Límite máximo para el bonus opcional
  const MAX_LIMIT = 10;
  const isMaxReached = count >= MAX_LIMIT;

  // Handlers para las acciones
  const handleIncrement = () => {
    if (!isMaxReached) {
      setCount(prev => prev + 1);
    }
  };

  const handleReset = () => {
    setCount(0);
  };

  const handleToggleTheme = () => {
    setIsDarkMode(prev => !prev);
  };

  return (
    <SafeAreaView style={styles.screenContainer}>
      {/* Ajustamos la barra de estado superior según el tema actual */}
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />

      {/* Contenedor tipo Tarjeta (Card) */}
      <View style={styles.card}>
        <Text style={styles.title}>Práctica 01-A: Contador</Text>
        <Text style={styles.themeSubtitle}>
          Tema actual: {isDarkMode ? '🌙 Oscuro' : '☀️ Claro'}
        </Text>

        {/* Valor del contador grande y centrado */}
        <Text style={styles.counterText}>{count}</Text>

        {/* Bonus: Aviso visual al alcanzar el límite máximo de 10 */}
        {isMaxReached && (
          <Text style={styles.limitWarningText}>
            ⚠️ Se ha alcanzado el límite máximo (10)
          </Text>
        )}

        {/* Fila de botones de acción: +1 y Reset */}
        <View style={styles.buttonRow}>
          <CustomButton
            title="+1"
            onPress={handleIncrement}
            backgroundColor={colors.buttonPrimary}
            disabled={isMaxReached}
            disabledColor={colors.buttonDisabled}
          />

          <CustomButton
            title="Reset"
            onPress={handleReset}
            backgroundColor={colors.buttonReset}
          />
        </View>

        {/* Botón para alternar tema */}
        <View style={styles.fullWidthButton}>
          <CustomButton
            title={`Cambiar a Tema ${isDarkMode ? 'Claro ☀️' : 'Oscuro 🌙'}`}
            onPress={handleToggleTheme}
            backgroundColor={colors.buttonToggle}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};
