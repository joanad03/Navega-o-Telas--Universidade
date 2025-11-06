import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';

const courses = [
  { id: '1', name: 'Engenharia Informática' },
  { id: '2', name: 'Gestão Hoteleira e Turismo' },
  { id: '3', name: 'Medicina Dentária' },
];

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Universidade Explorer</Text>

      <FlatList
        data={courses}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate('Course', { course: item })}
          >
            <Text style={styles.buttonText}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#ADD8E6' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#003366', marginBottom: 20 },
  button: { backgroundColor: '#CBA6F7', padding: 10, borderRadius: 10, marginVertical: 5, width: 200, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold' },
});
