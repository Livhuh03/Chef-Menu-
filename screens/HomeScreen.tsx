import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useApp } from '../App';

type Props = NativeStackScreenProps<any, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  const { items } = useApp();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Chef Menu — Home</Text>
      <Text style={styles.subtitle}>Total items prepared: {items.length}</Text>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Add')}>
        <Text style={styles.buttonText}>Add Menu Item</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, styles.secondary]} onPress={() => navigation.navigate('MenuList')}>
        <Text style={[styles.buttonText, styles.secondaryText]}>View Menu List</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, alignItems: 'center', backgroundColor: '#f7f9fb' },
  title: { fontSize: 22, fontWeight: '700', marginTop: 20 },
  subtitle: { fontSize: 16, marginVertical: 12, color: '#333' },
  button: {
    width: '100%',
    padding: 14,
    backgroundColor: '#0b63ce',
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 12,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2
  },
  buttonText: { color: '#fff', fontWeight: '600' },
  secondary: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#d0d7de' },
  secondaryText: { color: '#0b63ce' }
});
