import React, {useState, useEffect} from 'react';
import { View, StyleSheet, ScrollView, Image, Pressable } from 'react-native';
import LargeTextbox from './components/LargeTextbox'

const ArticleScreen = ({navigation, route}) => {

  const {article_id} = route.params;
  const [article, setArticle] = useState({id: 0, title: '', displayText: 'empty...'});
  const [title, setTitle] = useState(article.title);
  const [displayText, setDisplayText] = useState(article.displayText);

  const images = {
    trash: require('./images/trash.png'),
    edit: require('./images/edit.png')
  }

  const getArticle = () => {
        fetch("https://unvigorous-unmanfully-stephanie.ngrok-free.dev/artikler/"+article_id)
          .then((res) => res.json())
          .then((res) => {
            setArticle(res);
          })
    }

  const deleteArticle = () => {
    fetch("https://unvigorous-unmanfully-stephanie.ngrok-free.dev/artikler/"+article.id,
      {method: 'DELETE'}
    ).then(() => {
      navigation.goBack()
    })
  }
  
    useEffect(() => {
        getArticle()
      });

  return (
    <ScrollView>
      <LargeTextbox key={'article_'+article.id} title={article.title} displayText={article.displayText} />
      <View style={{flex: 1, flexDirection: 'row', justifyContent: 'space-between'}}>
        <Pressable onPress={()=>{navigation.navigate('Edit', {article: article})}}><Image source={images.edit} style={{width: 100, height: 100}} /></Pressable>
        <Pressable onPress={()=>{deleteArticle()}}><Image source={images.trash} style={{width: 100, height: 100}} /></Pressable>
      </View>
      
    </ScrollView>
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
  }
});

export default ArticleScreen;