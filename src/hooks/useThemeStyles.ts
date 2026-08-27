import { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { darkColors, lightColors } from '../types/theme';

/**
 * Custom Hook: useThemeStyles
 * Recibe si el tema oscuro está activo y retorna los colores y estilos
 * correspondientes de manera memorizada para evitar re-calculos innecesarios.
 */
export const useThemeStyles = (isDarkMode: boolean) => {
  // Elegimos la paleta actual según isDarkMode
  const colors = isDarkMode ? darkColors : lightColors;

  // Creamos los estilos dinámicos basándonos en la paleta activa
  const styles = useMemo(() => {
    return StyleSheet.create({
      // Contenedor principal de la pantalla
      screenContainer: {
        flex: 1,
        backgroundColor: colors.background,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
      },
      // Tarjeta principal (Card) que contiene el contador y acciones
      card: {
        width: '100%',
        maxWidth: 380, // Evita que en tablets o pantallas anchas sea gigante
        backgroundColor: colors.cardBackground,
        borderRadius: 24,
        padding: 28,
        alignItems: 'center',
        // Sombra para iOS
        shadowColor: isDarkMode ? '#000' : '#888',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: isDarkMode ? 0.4 : 0.12,
        shadowRadius: 16,
        // Elevación para Android
        elevation: 8,
        borderWidth: 1,
        borderColor: colors.border,
      },
      // Título superior
      title: {
        fontSize: 22,
        fontWeight: '700',
        color: colors.textPrimary,
        marginBottom: 8,
      },
      // Subtítulo indicador de tema activo
      themeSubtitle: {
        fontSize: 14,
        color: colors.textSecondary,
        marginBottom: 24,
      },
      // Valor del contador (grande y centrado)
      counterText: {
        fontSize: 72,
        fontWeight: '800',
        color: colors.textPrimary,
        marginVertical: 16,
        textAlign: 'center',
      },
      // Mensaje de advertencia cuando se llega al límite 10 (Bonus)
      limitWarningText: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.buttonReset,
        marginBottom: 16,
        textAlign: 'center',
      },
      // Contenedor de botones de acción (+1 y Reset)
      buttonRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        gap: 12,
        marginBottom: 16,
      },
      // Botón full width para el toggle de tema
      fullWidthButton: {
        width: '100%',
        marginTop: 8,
      },
    });
  }, [isDarkMode, colors]);

  return { colors, styles };
};
