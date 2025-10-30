import React, {useState, useEffect} from 'react';
import { View, StyleSheet, ScrollView, Image, Alert } from 'react-native';
import Card from './components/Card'
import Header from './components/Header'

const RestaurantsScreen = () => {
  const [items, setItems] = useState([])

  
  const getRestaurants = () => {
      fetch("https://unvigorous-unmanfully-stephanie.ngrok-free.dev/restauranter")
        .then((res) => res.json())
        .then((res) => {
          setItems(res);
        })
    
  }

  useEffect(() => {
      getRestaurants()
    }, []);

  return (
    <View>
      {items.map((item) => {
            return <Card key={item.id} title={item.navn} displayText={item.adresse} />
          })}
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
  }
});

export default RestaurantsScreen;