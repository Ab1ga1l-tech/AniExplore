import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  ActivityIndicator,
  ScrollView,
  Alert,
  StyleSheet,
} from "react-native";
import api from "../services/api";

export default function DetailsScreen({ route }) {
  const { id } = route.params;

  const [anime, setAnime] = useState(null);
  const [loading, setLoading] = useState(false);

  async function fetchDetails() {
    try {
      setLoading(true);

      const response = await api.get(`/anime/${id}`);

      setAnime(response.data.data);
    } catch (error) {
      Alert.alert("Erro", "Não foi possível carregar os detalhes.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchDetails();
  }, []);

  if (loading || !anime) {
    return <ActivityIndicator style={{ flex: 1 }} size="large" />;
  }

  return (
    <ScrollView style={styles.container}>
      <Image
        source={{ uri: anime.images.jpg.large_image_url }}
        style={styles.image}
      />

      <Text style={styles.title}>{anime.title}</Text>

      <Text style={styles.score}>⭐ Score: {anime.score}</Text>

      <Text style={styles.synopsis}>{anime.synopsis}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  image: {
    width: "100%",
    height: 400,
    borderRadius: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 10,
  },
  score: {
    fontSize: 16,
    marginVertical: 6,
  },
  synopsis: {
    fontSize: 14,
    lineHeight: 20,
  },
});