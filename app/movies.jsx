import React from "react";
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Image, ScrollView } from "react-native";

const movies = [
  { title: "Hounds of War", image: "https://m.media-amazon.com/images/I/71p1y9VjLXL._AC_SY679_.jpg" },
  { title: "Life After Fighting", image: "https://m.media-amazon.com/images/I/81yXj3hTiFL._AC_SY679_.jpg" },
];

export default function MovieRecommendation() {
  const renderSection = (title) => (
    <View style={{ marginBottom: 20 }}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{title}</Text>
        <TouchableOpacity>
          <Text style={styles.viewAll}>View All</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.movieRow}>
        {movies.map((movie, i) => (
          <Image key={i} source={{ uri: movie.image }} style={styles.movieImage} />
        ))}
      </View>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>MOVIE REC</Text>

      <View style={styles.searchBar}>
        <TextInput placeholder="Search" placeholderTextColor="#aaa" style={styles.searchInput} />
      </View>

      {renderSection("Recommended")}
      {renderSection("Latest Movies")}
      {renderSection("Recommended")}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000", padding: 15 },
  header: { color: "#fdd", fontWeight: "bold", fontSize: 16, marginBottom: 10 },
  searchBar: {
    backgroundColor: "#111",
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 20,
    height: 40,
    justifyContent: "center",
  },
  searchInput: { color: "#fff" },
  sectionHeader: { flexDirection: "row", justifyContent: "space-between", marginBottom: 10 },
  sectionTitle: { color: "#fff", fontWeight: "bold", fontSize: 16 },
  viewAll: { color: "#ff4d4d", fontWeight: "bold" },
  movieRow: { flexDirection: "row", justifyContent: "space-between" },
  movieImage: { width: "48%", height: 200, borderRadius: 8 },
});
