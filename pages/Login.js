import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { TextInput } from 'react-native-web';

export default function Login({navigate}) {

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  const findUsers = async () => {
    const response = await fetch('http://localhost:3000/usuario')
    const data = await response.json()
    console.log(data)
  }

  const login = async () => {
    const response = await fetch('http://localhost:3000/usuario', {
      method: 'POST',
      headers: {
        'Content-Type':'application/json'
      },
      body: JSON.stringify(
        { name, email }
      )
    })
    const data = await response.json()
    if(data.ok){
      navigate('Tarefa')
    }else{
      alert("usuario ou senha incorretos ou vazio")
    }
    console.log(data)
    
  }

  

  return (
    <View style={styles.container}>
      <Text>Login</Text>
      
      <TextInput
        value={name}
        placeholder='Nome'
        onChangeText={setName}
      >
      </TextInput>
      <TextInput
        value={email}
        placeholder='Email'
        onChangeText={setEmail}
      >
      </TextInput>

      <TouchableOpacity onPress={findUsers}>
        <Text>Buscar Usuarios</Text>
      </TouchableOpacity>
      
      <TouchableOpacity onPress={login}>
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
