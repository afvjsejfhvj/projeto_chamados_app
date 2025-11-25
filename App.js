import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { TextInput } from 'react-native';
import Login from './pages/Login';
import Tarefa from './pages/Tarefa';
import Home from './pages/Home';

export default function App() {

  const [navigation, setNavigation] = useState('')

  const viewPage = () => {
    switch (navigation) {
      case '': 
        return <Home navigate={setNavigation}></Home>
      case 'Login':
        return <Login navigate={setNavigation}></Login>
        break;
      case 'Tarefa':
        return <Tarefa navigate={setNavigation}></Tarefa>
        break;
      default:
        
        break;
    }
  }


  return (
    <View style={styles.container}>
      {viewPage()}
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
});
