import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { useRouter } from "expo-router";

const genres = [
  "Action", "Horror", "Comedy", "Science Fiction",
  "Romance", "Animation", "Adventure"
];

export default function GenreSelection() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ alignItems: "center" }}>
      <Text style={styles.title}>Which Kind Of Movie</Text>
      <Text style={styles.subtitle}>Do you Want to Watch?</Text>

      {genres.map((genre, i) => (
        <TouchableOpacity
          key={i}
          style={styles.button}
          onPress={() => router.push("/movies")}
        >
          <Text style={styles.buttonText}>{genre}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000", paddingTop: 50 },
  title: { color: "#fff", fontWeight: "bold", fontSize: 18 },
  subtitle: { color: "#fff", fontSize: 16, marginBottom: 20 },
  button: {
    borderWidth: 1,
    borderColor: "#fff",
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 60,
    marginVertical: 10,
  },
  buttonText: { color: "#fff", fontSize: 16 },
});
