// Definición del tipo de Tema
export type ThemeMode = 'light' | 'dark';

// Interface para los colores principales de la aplicación
export interface ThemeColors {
  background: string;
  cardBackground: string;
  textPrimary: string;
  textSecondary: string;
  buttonPrimary: string;
  buttonDisabled: string;
  buttonReset: string;
  buttonToggle: string;
  border: string;
}

// Paleta de colores para Tema Claro
export const lightColors: ThemeColors = {
  background: '#F4F6F8',
  cardBackground: '#FFFFFF',
  textPrimary: '#1F2937',
  textSecondary: '#6B7280',
  buttonPrimary: '#2563EB',  // Azul vibrante
  buttonDisabled: '#9CA3AF', // Gris para deshabilitado
  buttonReset: '#EF4444',    // Rojo
  buttonToggle: '#8B5CF6',   // Violeta
  border: '#E5E7EB',
};

// Paleta de colores para Tema Oscuro
export const darkColors: ThemeColors = {
  background: '#111827',
  cardBackground: '#1F2937',
  textPrimary: '#F9FAFB',
  textSecondary: '#9CA3AF',
  buttonPrimary: '#3B82F6',
  buttonDisabled: '#4B5563',
  buttonReset: '#F87171',
  buttonToggle: '#A78BFA',
  border: '#374151',
};
