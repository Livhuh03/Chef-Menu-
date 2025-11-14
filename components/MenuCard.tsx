import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MenuItem } from '../App';

export default function MenuCard({ item }: { item: MenuItem }) {
  return (
    <View style={styles.card}>
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.desc}>{item.description}</Text>
        <Text style={styles.meta}>{item.course} • R{item.price.toFixed(2)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', padding: 12, borderRadius: 10, marginBottom: 10, borderWidth: 1, borderColor: '#e6ebf0' },
  name: { fontSize: 16, fontWeight: '700' },
  desc: { marginTop: 6, color: '#555' },
  meta: { marginTop: 8, color: '#0b63ce', fontWeight: '600' }
});
