import { useState, useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { TextInput } from 'react-native';

export default function Tarefa({navigate}) {

  const [tarefa, setTarefa] = useState([])
  const [name, setName] = useState('')  
  const [email, setEmail] = useState('')


  useEffect(() => {
    fetch("http://localhost:3000/tarefas", {
      method: "GET",
      headers: {
        "Content-Type": "application/json"
      },
    })
      .then(res => res.json())
      .then(id => {
        setTarefa(id);

      })
      .catch(err => {
        console.error(err);
        alert("Erro ao conectar à API");
      });
  }, []);

  return (
    <View style={styles.container}>
      <Text> tarefas </Text>
      {tarefa.length === 0 ? (<Text>Sem tarefas</Text>) : (
        id.map((t, index) => (
          <View key={index} >
            <Text>{t.email}</Text>
            <Text>{t.name}</Text>
          </View>
        )


        ))}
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
