import React, {useState, useEffect} from 'react';
import { View, StyleSheet, ScrollView, Image, Alert, Pressable } from 'react-native';
import Card from './components/Card'
import Header from './components/Header'

const HomeScreen = ({navigation}) => {
  const image = {
    logo: require('./images/logo.png'),
    tyholttårn: require('./images/tyholttårn.jpg'),
    gruppemåltid: require('./images/gruppemåltid.jpg'),
    plus: require('./images/plus.png')
  }
  const [cards, setCards] = useState([]);

  const header_items = ['Restaurants', 'Takeaway', 'About us'];

  const getCards = () => {
    fetch("https://unvigorous-unmanfully-stephanie.ngrok-free.dev/artikler")
      .then((response) => response.json())
      .then( (response) => {
        setCards(response);
      })

  }

  useEffect(() => {
    getCards()
  }, []);

  
  
  const showCardItems = (category) => {

    if (category == 'Restaurants'){
      navigation.navigate('Restaurants');
    }
    
  }

  return (
    <ScrollView>
        <Header logo={image.logo} items={header_items} handlePress={showCardItems} />
        <Image source={image.gruppemåltid} style={{width: 400, height: 400}} />
        <View style={styles.container}>
          {cards.map((card, i) => {
            return <Card key={card.id} title={card.title} displayText={card.displayText} handlePress={() => {navigation.navigate('Article', {article_id: card.id})}} />
          })}
          <Pressable onPress={()=>{navigation.navigate('Create')}}><Image source={image.plus} style={{width: 100, height: 100}} /></Pressable>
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

export default HomeScreen;