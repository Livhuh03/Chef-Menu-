import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { useApp, MenuItem } from '../App';
import MenuCard from '../components/MenuCard';

export default function MenuListScreen() {
  const { items } = useApp();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Menu List ({items.length})</Text>
      <FlatList
        data={items}
        keyExtractor={(i: MenuItem) => i.id}
        renderItem={({ item }) => <MenuCard item={item} />}
        ListEmptyComponent={<Text style={styles.empty}>No menu items yet. Add some from Home.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f7f9fb' },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 12 },
  empty: { textAlign: 'center', marginTop: 20, color: '#666' }
});
