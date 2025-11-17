import { useNavigation } from '@react-navigation/native';
import { StyleSheet, Text,Button, View } from 'react-native';

export default function Screen2() {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        Pantalla 2
      </Text>
      <Button 
      title= 'Ir a pantalla 1'
      onPress={() => navigation.navigate('Pantalla 1')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text:{
    fontSize: 18,
  }
});
