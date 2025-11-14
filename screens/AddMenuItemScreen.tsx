import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useApp } from '../App';

export default function AddMenuItemScreen({ navigation }: any) {
  const { addItem } = useApp();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [course, setCourse] = useState<'Starter' | 'Main' | 'Dessert'>('Starter');
  const [price, setPrice] = useState('');

  const handleAdd = () => {
    if (!name.trim()) return Alert.alert('Validation', 'Please enter dish name');
    const numericPrice = Number(price);
    if (isNaN(numericPrice) || numericPrice < 0) return Alert.alert('Validation', 'Enter a valid price');

    addItem({ name: name.trim(), description: description.trim(), course, price: numericPrice });
    // simple animation-like feedback with alert then navigate back
    navigation.navigate('Home');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Dish name</Text>
      <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="E.g. Grilled Salmon" />

      <Text style={styles.label}>Description</Text>
      <TextInput style={[styles.input, { height: 80 }]} value={description} onChangeText={setDescription} placeholder="Short description" multiline />

      <Text style={styles.label}>Course</Text>
      <View style={styles.row}>
        {(['Starter','Main','Dessert'] as const).map(c => (
          <TouchableOpacity key={c} onPress={() => setCourse(c)} style={[styles.chip, course === c && styles.chipActive]}>
            <Text style={course === c ? styles.chipTextActive : styles.chipText}>{c}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Price (ZAR)</Text>
      <TextInput style={styles.input} keyboardType="numeric" value={price} onChangeText={setPrice} placeholder="e.g. 75.00" />

      <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
        <Text style={styles.addButtonText}>Add Dish</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f7f9fb' },
  label: { fontSize: 14, marginTop: 12, marginBottom: 6, color: '#333' },
  input: { backgroundColor: '#fff', padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#e3e7ea' },
  row: { flexDirection: 'row', marginTop: 6 },
  chip: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 20, backgroundColor: '#fff', borderWidth: 1, borderColor: '#d0d7de', marginRight: 8 },
  chipActive: { backgroundColor: '#0b63ce', borderColor: '#0b63ce' },
  chipText: { color: '#333' },
  chipTextActive: { color: '#fff' },
  addButton: { marginTop: 20, backgroundColor: '#0b63ce', padding: 14, borderRadius: 10, alignItems: 'center' },
  addButtonText: { color: '#fff', fontWeight: '700' }
});
