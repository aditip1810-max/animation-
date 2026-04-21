import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Image,
} from "react-native";

export default function App() {
  const [planets, setPlanets] = useState([]);

  useEffect(() => {
    fetch("https://swapi.dev/api/planets/")
      .then((res) => res.json())
      .then((data) => setPlanets(data.results))
      .catch(() => console.log("error"));
  }, []);

  return (
    <View style={styles.container}>

      {/* ⭐ IMAGE AT TOP */}
      <Image
        source={{
          uri: "https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fgetwallpapers.com%2Fwallpaper%2Ffull%2F8%2F2%2F3%2F257049.jpg&f=1&nofb=1&ipt=78c2ad652edf663580afd92b9fa9925e25892c7b9ab46789ba5f0752e5c409b6",
        }}
        style={styles.image}
      />

      {/* ⭐ SCROLL LIST */}
      <ScrollView>
        {planets.length === 0 ? (
          <Text>Loading...</Text>
        ) : (
          planets.map((planet, index) => (
            <View key={index} style={styles.item}>
              <Text style={styles.text}>{planet.name}</Text>
            </View>
          ))
        )}
      </ScrollView>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
  },

  image: {
    width: "100%",
    height: 200,
    marginBottom: 10,
    borderRadius: 10,
  },

  item: {
    padding: 20,
    backgroundColor: "#ddd",
    marginBottom: 10,
    borderRadius: 8,
  },

  text: {
    fontSize: 18,
  },
});