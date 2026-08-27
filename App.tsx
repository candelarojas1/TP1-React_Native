import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  Pressable,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { useThemeStyles } from './src/hooks/useThemeStyles';
import { CounterCard } from './src/components/CounterCard';
import { TodoList } from './src/components/TodoList';

type ActiveTab = 'counter' | 'todo';

export default function App() {
  // Estado para controlar la pestaña activa (Contador vs To-Do List)
  const [activeTab, setActiveTab] = useState<ActiveTab>('counter');
  
  // Estado para el Tema Oscuro/Claro global
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);

  // Hook personalizado de estilos de tema
  const { colors } = useThemeStyles(isDarkMode);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />

      {/* Header superior con Selector de Ejercicios y Toggle de Tema */}
      <View style={[styles.header, { borderColor: colors.border }]}>
        {/* Pestañas de Navegación (01-A vs 02-B) */}
        <View style={[styles.tabContainer, { backgroundColor: colors.cardBackground }]}>
          <Pressable
            onPress={() => setActiveTab('counter')}
            style={[
              styles.tab,
              activeTab === 'counter' && { backgroundColor: colors.buttonPrimary },
            ]}
          >
            <Text
              style={[
                styles.tabText,
                { color: activeTab === 'counter' ? '#FFFFFF' : colors.textPrimary },
              ]}
            >
              01 - Contador
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setActiveTab('todo')}
            style={[
              styles.tab,
              activeTab === 'todo' && { backgroundColor: colors.buttonPrimary },
            ]}
          >
            <Text
              style={[
                styles.tabText,
                { color: activeTab === 'todo' ? '#FFFFFF' : colors.textPrimary },
              ]}
            >
              02 - To-Do List
            </Text>
          </Pressable>
        </View>

        {/* Botón rápido de Tema (Sol / Luna) en la cabecera */}
        <Pressable
          onPress={() => setIsDarkMode(prev => !prev)}
          style={[styles.themeIconButton, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}
        >
          <Text style={{ fontSize: 18 }}>{isDarkMode ? '☀️' : '🌙'}</Text>
        </Pressable>
      </View>

      {/* Cuerpo principal que renderiza la pestaña activa */}
      <View style={styles.body}>
        {activeTab === 'counter' ? (
          <CounterCard />
        ) : (
          <TodoList colors={colors} isDarkMode={isDarkMode} />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 12,
    gap: 10,
  },
  tabContainer: {
    flex: 1,
    flexDirection: 'row',
    borderRadius: 12,
    padding: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  tabText: {
    fontSize: 13,
    fontWeight: '700',
  },
  themeIconButton: {
    width: 44,
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  body: {
    flex: 1,
    marginTop: 8,
  },
});
