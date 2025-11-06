import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function StudentsScreen({ route }) {
  const { courseName } = route.params;

  
  const studentsByCourse = {
    'Engenharia Informática': [
      'Joana Dias',
      'Leonardo Dionísio',
      'Clayto dos Santos',
      
    ],
    'Gestão Hoteleira e Turismo': [
      'Yannick Martins',
      'Diego Graça',
  
    ],
    'Medicina Dentária': [
      'Bruna',
      'Marta Freitas',
      
    ],
  };

  // 🔹 Pega a lista correspondente (ou padrão se não existir)
  const students = studentsByCourse[courseName] || ['Sem alunos registados'];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Estudantes de {courseName}</Text>
      {students.map((student, index) => (
        <Text key={index} style={styles.text}>• {student}</Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: '#ADD8E6', 
    padding: 20 
  },
  title: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    color: '#003366', 
    marginBottom: 20, 
    textAlign: 'center' 
  },
  text: { 
    fontSize: 18, 
    color: '#003366', 
    marginVertical: 4 
  },
});
