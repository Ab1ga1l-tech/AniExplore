import React, { useEffect, useState } from "react";
import {
  View,
  FlatList,
  ActivityIndicator,
  Alert,
  TextInput,
  StyleSheet,
} from "react-native";
import api from "../services/api";
import AnimeCard from "../components/AnimeCard";

export default function HomeScreen({ navigation }) {
  const [animes, setAnimes] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  // 🔥 carregar top animes
  async function fetchTopAnimes(nextPage = 1) {
    try {
      setLoading(true);

      const response = await api.get(`/top/anime?page=${nextPage}`);

      const novos = response.data.data;

      setAnimes((prev) => [...prev, ...novos]);
    } catch (error) {
      Alert.alert("Erro", "Não foi possível carregar os animes.");
    } finally {
      setLoading(false);
    }
  }

  // 🔍 busca (BÔNUS)
  async function handleSearch() {
    try {
      setLoading(true);

      const response = await api.get(`/anime?q=${search}`);

      setAnimes(response.data.data);
      setPage(1);
    } catch (error) {
      Alert.alert("Erro", "Falha na busca.");
    } finally {
      setLoading(false);
    }
  }

  // 📦 carregar ao montar
  useEffect(() => {
    fetchTopAnimes();
  }, []);

  // 🔄 scroll infinito
  function loadMore() {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchTopAnimes(nextPage);
  }

  return (
    <View style={{ flex: 1 }}>
      {/* 🔍 busca */}
      <TextInput
        placeholder="Buscar anime..."
        style={styles.input}
        value={search}
        onChangeText={setSearch}
        onSubmitEditing={handleSearch}
      />

      <FlatList
        data={animes}
        keyExtractor={(item) => String(item.mal_id)}
        numColumns={2}
        renderItem={({ item }) => (
          <AnimeCard
            anime={item}
            onPress={() =>
              navigation.navigate("Details", { id: item.mal_id })
            }
          />
        )}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          loading ? <ActivityIndicator size="large" /> : null
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: "#fff",
    padding: 10,
    margin: 10,
    borderRadius: 8,
  },
});