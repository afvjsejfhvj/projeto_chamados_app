import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { TextInput } from 'react-native-web';

export default function Register({navigate}) {

  const [name, setName] = useState('')  
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [profile, setProfile] = useState('')


  const register = async () => {
    const response = await fetch('http://localhost:3000/users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(
        { name, email, password, profile }
      )
    })
    const data = await response.json()
    console.log(data)
  }

  return (
    <View style={styles.container}>
      <Text>Cadastro</Text>
      <TextInput
        value={name}
        placeholder='nome'
        onChangeText={setName}
      />
      <TextInput
        value={email}
        placeholder='Email'
        onChangeText={setEmail}
      />
      <TextInput
        value={password}
        placeholder='Senha'
        onChangeText={setPassword}
      />
      <TextInput
        value={profile}
        placeholder='Profile'
        onChangeText={setProfile}
      />

      <TouchableOpacity onPress={register}>
        <Text>Cadastrar</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={()=> navigate('')}>
        <Text>Logar</Text>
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
