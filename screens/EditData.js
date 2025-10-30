import React, {useState, useEffect} from 'react';
import { View, StyleSheet, Text, TextInput, Button } from 'react-native';

const EditDataScreen = ({navigation, route}) => {

  const {article} = route.params;

  const [title, setTitle] = useState(article.title);
  const [displayText, setDisplayText] = useState(article.displayText);

  const editArticle = () => {
    fetch("https://unvigorous-unmanfully-stephanie.ngrok-free.dev/artikler/"+article.id,
      {
        method: 'PUT',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify ({
          title: title,
          displayText: displayText
        })
      }
    ).then(() => {
      navigation.goBack()
    })
  }

  return (
      <View>
        <Text>Title:</Text>
      <TextInput style={styles.input} onChangeText={setTitle} value={title} />
      <Text>Text:</Text>
      <TextInput style={styles.input} onChangeText={setDisplayText} value={displayText} />
      <Button title="Submit" onPress={() => {editArticle()}} />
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

export default EditDataScreen;