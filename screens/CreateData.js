import React, {useState, useEffect} from 'react';
import { View, StyleSheet, Text, TextInput, Button } from 'react-native';

const CreateDataScreen = ({navigation}) => {

  const [article, setArticle] = useState({title: '', displayText: 'empty...'});

  const [title, setTitle] = useState('');
  const [displayText, setDisplayText] = useState('');


  const postArticle = () => {
    fetch("https://unvigorous-unmanfully-stephanie.ngrok-free.dev/artikler",
      {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify ({
          title: title,
          displayText: displayText
        })
      }
    );
  }

  return (
    <View>
      <Text>Title:</Text>
      <TextInput style={styles.input} onChangeText={setTitle} value={title} />
      <Text>Text:</Text>
      <TextInput style={styles.input} onChangeText={setDisplayText} value={displayText} />
      <Button title="Submit" onPress={() => {
        setArticle({title: title, displayText: displayText});
        postArticle;
        navigation.navigate('Home');
        }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-evenly",
    alignItems: "center",
    alignContent: "center",
    flexDirection: "column",
    flexWrap: "wrap",
  },
  section: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: '100%',
    backgroundColor: "#eeeeeef5",
  },
  input: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
  },
});

export default CreateDataScreen;