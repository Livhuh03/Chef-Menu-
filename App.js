
import React, { useState, useMemo } from 'react';
import { SafeAreaView, View, Text, TextInput, Button, FlatList, TouchableOpacity, Alert, StyleSheet, ScrollView } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Picker } from '@react-native-picker/picker';

const Stack = createNativeStackNavigator();
const COURSES = ['Starters', 'Mains', 'Dessert', 'Drinks'];

function HomeScreen({ navigation, route }) {
  // menuItems passed via params (reference)
  const menuItems = route.params?.menuItems;
  const setMenuItems = route.params?.setMenuItems;

  // derived values
  const totalCount = menuItems.length;

  const avgByCourse = useMemo(() => {
    const map = {};
    COURSES.forEach(c => map[c] = { sum:0, count:0 });
    menuItems.forEach(item => {
      if (map[item.course]) {
        map[item.course].sum += Number(item.price) || 0;
        map[item.course].count += 1;
      }
    });
    const result = {};
    Object.keys(map).forEach(c => {
      result[c] = map[c].count ? (map[c].sum / map[c].count).toFixed(2) : '-';
    });
    return result;
  }, [menuItems]);

  return (
    <SafeAreaView style={{flex:1, padding:10}}>
      <ScrollView>
        <Text style={styles.title}>Chef's Menu</Text>
        <View style={styles.card}>
          <Text style={styles.stat}>Total items: {totalCount}</Text>
          <Text style={styles.stat}>Average price by course:</Text>
          {COURSES.map(c => (
            <Text key={c} style={styles.avgRow}>{c}: {avgByCourse[c]}</Text>
          ))}
        </View>

        <View style={{flexDirection:'row', justifyContent:'space-between', marginVertical:8}}>
          <Button title="Add / Manage Items" onPress={() => navigation.navigate('Manage')} />
          <Button title="Filter by Course (Guest)" onPress={() => navigation.navigate('Filter')} />
        </View>

        <Text style={{fontSize:18, marginTop:12}}>Complete Menu</Text>
        {menuItems.length === 0 ? <Text style={{padding:8}}>No menu items yet.</Text> :
          <FlatList
            data={menuItems}
            keyExtractor={(item, index) => item.id ?? index.toString()}
            renderItem={({item, index}) => (
              <View style={styles.itemRow}>
                <View style={{flex:1}}>
                  <Text style={styles.itemTitle}>{item.name} <Text style={{fontSize:12, color:'#555'}}>({item.course})</Text></Text>
                  <Text style={styles.itemDesc}>{item.description}</Text>
                </View>
                <View style={{alignItems:'flex-end'}}>
                  <Text style={styles.itemPrice}>${Number(item.price).toFixed(2)}</Text>
                </View>
              </View>
            )}
          />
        }
      </ScrollView>
    </SafeAreaView>
  );
}

function ManageScreen({ navigation, route }) {
  const menuItems = route.params.menuItems;
  const setMenuItems = route.params.setMenuItems;

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [course, setCourse] = useState(COURSES[0]);
  const [price, setPrice] = useState('');

  function addItem() {
    if (!name.trim()) {
      Alert.alert('Validation', 'Dish name is required');
      return;
    }
    if (!price || isNaN(Number(price))) {
      Alert.alert('Validation', 'Valid price is required');
      return;
    }
    const newItem = {
      id: Date.now().toString(),
      name: name.trim(),
      description: description.trim(),
      course,
      price: Number(price)
    };
    // save in array (in-memory)
    setMenuItems(prev => [ ...prev, newItem ]);
    // clear
    setName(''); setDescription(''); setPrice('');
    Alert.alert('Success', 'Item added');
  }

  function removeItem(id) {
    Alert.alert('Remove', 'Remove this item?', [
      {text:'Cancel',style:'cancel'},
      {text:'Remove', style:'destructive', onPress: () => setMenuItems(prev => prev.filter(i => i.id !== id))}
    ]);
  }

  return (
    <SafeAreaView style={{flex:1, padding:10}}>
      <ScrollView>
        <Text style={styles.title}>Add / Remove Menu Items</Text>

        <TextInput placeholder="Dish Name" value={name} onChangeText={setName} style={styles.input} />
        <TextInput placeholder="Description" value={description} onChangeText={setDescription} style={styles.input} multiline />
        <View style={styles.pickerRow}>
          <Text style={{marginBottom:6}}>Select Course</Text>
          <Picker selectedValue={course} onValueChange={(v)=>setCourse(v)} style={{width:'100%'}}>
            {COURSES.map(c=> <Picker.Item label={c} value={c} key={c} />)}
          </Picker>
        </View>
        <TextInput placeholder="Price" keyboardType="numeric" value={price} onChangeText={setPrice} style={styles.input} />

        <Button title="Add Item" onPress={addItem} />

        <Text style={{fontSize:18, marginTop:12}}>Current Items</Text>
        {menuItems.length === 0 ? <Text style={{padding:8}}>No items added yet.</Text> :
          <FlatList
            data={menuItems}
            keyExtractor={item=>item.id}
            renderItem={({item}) => (
              <View style={styles.manageRow}>
                <View style={{flex:1}}>
                  <Text style={{fontWeight:'600'}}>{item.name} <Text style={{fontSize:12, color:'#555'}}>({item.course})</Text></Text>
                  <Text style={{color:'#444'}}>{item.description}</Text>
                </View>
                <View style={{alignItems:'flex-end'}}>
                  <Text style={{marginBottom:6}}>${Number(item.price).toFixed(2)}</Text>
                  <TouchableOpacity onPress={()=>removeItem(item.id)} style={styles.removeBtn}>
                    <Text style={{color:'#fff'}}>Remove</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          />
        }
      </ScrollView>
    </SafeAreaView>
  );
}

function FilterScreen({ navigation, route }) {
  const menuItems = route.params.menuItems;
  const [filter, setFilter] = useState(COURSES[0]);

  const filtered = menuItems.filter(i => i.course === filter);

  return (
    <SafeAreaView style={{flex:1, padding:10}}>
      <Text style={styles.title}>Filter by Course</Text>
      <View style={{marginBottom:8}}>
        <Picker selectedValue={filter} onValueChange={setFilter} style={{width:'100%'}}>
          {COURSES.map(c=> <Picker.Item label={c} value={c} key={c} />)}
        </Picker>
      </View>

      <Text style={{fontSize:16, marginBottom:8}}>Showing: {filter} ({filtered.length})</Text>
      {filtered.length === 0 ? <Text style={{padding:8}}>No items for selected course.</Text> :
        <FlatList
          data={filtered}
          keyExtractor={item=>item.id}
          renderItem={({item}) => (
            <View style={styles.itemRow}>
              <View style={{flex:1}}>
                <Text style={styles.itemTitle}>{item.name}</Text>
                <Text style={styles.itemDesc}>{item.description}</Text>
              </View>
              <Text style={styles.itemPrice}>${Number(item.price).toFixed(2)}</Text>
            </View>
          )}
        />
      }
    </SafeAreaView>
  );
}

export default function App() {
  const [menuItems, setMenuItems] = useState([
    // initial sample data
    { id: '1', name: 'Bruschetta', description: 'Grilled bread with tomato', course: 'Starters', price: 6.50 },
    { id: '2', name: 'Seared Salmon', description: 'Served with lemon butter', course: 'Mains', price: 18.00 },
    { id: '3', name: 'Chocolate Mousse', description: 'Rich dark chocolate', course: 'Dessert', price: 7.25 },
  ]);

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" options={{title:'Menu'}}>
          {props => <HomeScreen {...props} route={{...props.route, params:{menuItems, setMenuItems}}} />}
        </Stack.Screen>
        <Stack.Screen name="Manage" options={{title:'Manage Items'}}>
          {props => <ManageScreen {...props} route={{...props.route, params:{menuItems, setMenuItems}}} />}
        </Stack.Screen>
        <Stack.Screen name="Filter" options={{title:'Filter'}}>
          {props => <FilterScreen {...props} route={{...props.route, params:{menuItems, setMenuItems}}} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  title: { fontSize:22, fontWeight:'700', marginVertical:8 },
  card: { padding:10, borderWidth:1, borderRadius:8, marginBottom:10 },
  stat: { fontSize:16, marginBottom:6 },
  avgRow: { fontSize:14, marginLeft:6 },
  itemRow: { flexDirection:'row', padding:10, borderBottomWidth:0.5, borderColor:'#ddd', alignItems:'center' },
  itemTitle: { fontSize:16, fontWeight:'600' },
  itemDesc: { color:'#444' },
  itemPrice: { fontWeight:'700' },
  input: { borderWidth:1, padding:8, marginVertical:6, borderRadius:6 },
  pickerRow: { marginVertical:6 },
  manageRow: { flexDirection:'row', padding:10, borderBottomWidth:0.5, borderColor:'#eee', alignItems:'center' },
  removeBtn: { backgroundColor:'#c0392b', padding:6, borderRadius:6 },
});
