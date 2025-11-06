import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function CourseScreen({ route, navigation }) {
  const { course } = route.params;

  
  const courseDescriptions = {
  'Engenharia Informática':
    'O curso de Engenharia Informática forma profissionais capacitados para desenvolver software, projetar sistemas computacionais e administrar redes, unindo teoria e prática tecnológica.',
  'Gestão Hoteleira e Turismo':
    'O curso de Gestão Hoteleira e Turismo prepara profissionais para atuar no setor de hospitalidade e turismo, com foco em gestão, atendimento e sustentabilidade.',
  'Medicina Dentária':
    'O curso de Medicina Dentária capacita profissionais para diagnosticar, tratar e prevenir doenças bucais, promovendo saúde e bem-estar aos pacientes.',
};

  
  const description =
    courseDescriptions[course.name] ||
    'Descrição não disponível para este curso.';

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{course.name}</Text>
      <Text style={styles.description}>{description}</Text>

      <View style={{ marginTop: 20 }}>
        <Button
          title="Ver Estudantes"
          color="#CBA6F7"
          onPress={() =>
            navigation.navigate('Students', { courseName: course.name })
          }
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#ADD8E6', padding: 20 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#003366', textAlign: 'center' },
  description: { marginTop: 15, fontSize: 16, color: '#003366', textAlign: 'center', lineHeight: 22 },
});
