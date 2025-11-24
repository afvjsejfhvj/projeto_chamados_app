import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { TextInput } from 'react-native-web';

export default function Login({navigate}) {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const findUsers = async () => {
    const response = await fetch('http://localhost:3000/users')
    const data = await response.json()
    console.log(data)
  }

  const login = async () => {
    const response = await fetch('http://localhost:3000/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(
        { email, password }
      )
    })
    const data = await response.json()
    
    if(data.ok){
        navigate('home')
    }else{
        alert(data.message)
    }
    console.log(data)
  }

  return (
    <View style={styles.container}>
      <Text>Login</Text>
      <TextInput
        value={email}
        placeholder='Email'
        onChangeText={setEmail}
      >
      </TextInput>
      <TextInput
        value={password}
        placeholder='Senha'
        onChangeText={setPassword}
        //secureTextEntry={true}
      >
      </TextInput>

      <TouchableOpacity onPress={login}>
        <Text>Entrar</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={findUsers}>
        <Text>Buscar Usuarios</Text>
      </TouchableOpacity>
      
      <TouchableOpacity onPress={()=> navigate('register')}>
        <Text>Cadastrar-se</Text>
      </TouchableOpacity>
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
