import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, Alert } from 'react-native';

function App() {
  const [menuItems, setMenuItems] = useState([]);
  const [dishName, setDishName] = useState('');
  const [description, setDescription] = useState('');
  const [course, setCourse] = useState('Starters');
  const [price, setPrice] = useState('');

  const courses = ['Starters', 'Mains', 'Desserts', 'Drinks'];

  const addMenuItem = () => {
    if (!dishName.trim() || !description.trim() || !price.trim()) {
      Alert.alert('Missing Info', 'Please fill all fields');
      return;
    }

    const priceNumber = parseFloat(price);
    if (isNaN(priceNumber) || priceNumber <= 0) {
      Alert.alert('Invalid Price', 'Please enter a valid price');
      return;
    }

    const newItem = {
      id: Date.now().toString(),
      name: dishName,
      description: description,
      course: course,
      price: priceNumber
    };

    setMenuItems(currentItems => [...currentItems, newItem]);
    setDishName('');
    setDescription('');
    setCourse('Starters');
    setPrice('');
    
    Alert.alert('Success', 'Menu item added!');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Chris' Kitchen Diner</Text>
      
      <Text style={styles.total}>Total Items: {menuItems.length}</Text>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Add Your Dish Name"
          value={dishName}
          onChangeText={setDishName}
        />

        <TextInput
          style={styles.input}
          placeholder="Add Your Description"
          value={description}
          onChangeText={setDescription}
        />

        <Text style={styles.label}>Pick Your Course:</Text>
        <View style={styles.courseButtons}>
          {courses.map((courseItem) => (
            <TouchableOpacity
              key={courseItem}
              style={[
                styles.courseButton,
                course === courseItem && styles.selectedCourse
              ]}
              onPress={() => setCourse(courseItem)}
            >
              <Text style={[
                styles.courseText,
                course === courseItem && styles.selectedCourseText
              ]}>
                {courseItem}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TextInput
          style={styles.input}
          placeholder="Price"
          value={price}
          onChangeText={setPrice}
          keyboardType="numeric"
        />

        <TouchableOpacity style={styles.addButton} onPress={addMenuItem}>
          <Text style={styles.addButtonText}>Add to Menu</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.menuTitle}>Current Menu:</Text>
      
      <View style={styles.listContainer}>
        {menuItems.length === 0 ? (
          <Text style={styles.noItems}>No menu items yet</Text>
        ) : (
          <FlatList
            data={menuItems}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.menuItem}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemDescription}>{item.description}</Text>
                <Text style={styles.itemCourse}>Course: {item.course}</Text>
                <Text style={styles.itemPrice}>Price: R{item.price.toFixed(2)}</Text>
              </View>
            )}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#e6f2ff'
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 40,
    marginBottom: 20,
    color: '#0066cc'
  },
  total: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 20,
    color: '#004d99',
    fontWeight: '600'
  },
  form: {
    marginBottom: 20
  },
  input: {
    borderWidth: 1,
    borderColor: '#66a3ff',
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
    backgroundColor: 'white'
  },
  label: {
    fontSize: 16,
    marginBottom: 10,
    color: '#004d99',
    fontWeight: '600'
  },
  courseButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 10
  },
  courseButton: {
    padding: 10,
    margin: 5,
    backgroundColor: '#b3d9ff',
    borderRadius: 5
  },
  selectedCourse: {
    backgroundColor: '#0066cc'
  },
  courseText: {
    color: '#004d99'
  },
  selectedCourseText: {
    color: 'white'
  },
  addButton: {
    backgroundColor: '#0066cc',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center'
  },
  addButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold'
  },
  menuTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#0066cc'
  },
  listContainer: {
    flex: 1
  },
  noItems: {
    textAlign: 'center',
    color: '#66a3ff',
    fontSize: 16
  },
  menuItem: {
    borderWidth: 1,
    borderColor: '#66a3ff',
    padding: 15,
    marginBottom: 10,
    borderRadius: 5,
    backgroundColor: '#f0f8ff'
  },
  itemName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#004d99'
  },
  itemDescription: {
    fontSize: 14,
    color: '#666666',
    marginTop: 5
  },
  itemCourse: {
    fontSize: 14,
    color: '#0066cc',
    marginTop: 5,
    fontWeight: '600'
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#004d99',
    marginTop: 5
  }
});

export default App;