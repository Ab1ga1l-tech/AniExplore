import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";

export default function AnimeCard({ anime, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image
        source={{ uri: anime.images.jpg.image_url }}
        style={styles.image}
      />

      <Text numberOfLines={2} style={styles.title}>
        {anime.title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 6,
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 8,
    elevation: 3,
  },
  image: {
    width: "100%",
    height: 180,
    borderRadius: 6,
  },
  title: {
    marginTop: 6,
    fontWeight: "bold",
    fontSize: 12,
  },
});