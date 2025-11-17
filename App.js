import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Main from './Components/Main';
import { NavigationContainer } from '@react-navigation/native';
import Screen1 from './Components/Screen1';
import Screen2 from './Components/Screen2';

export default function App() {

  const Stack = createNativeStackNavigator();

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName='Main'>
        <Stack.Screen
        name='Main'
        component={Main}
        />
        <Stack.Screen
        name='Pantalla 1'
        component={Screen1}
        />
        <Stack.Screen
        name='Pantalla 2'
        component={Screen2}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
