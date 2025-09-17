import React from 'react';
import { View, Text, Button } from 'react-native';

export default function PatientsScreen({ navigation }) {
  return (
    <View>
      <Text>Patients</Text>
      <Button title="Add Patient" onPress={() => navigation.navigate('AddPatient')} />
    </View>
  );
}
