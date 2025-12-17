import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Button } from "../components/atoms/Button";

export function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to {{PROJECT_NAME_PASCAL}}</Text>
      <Text style={styles.subtitle}>
        Your React Native app is ready to go!
      </Text>
      <Button title="Get Started" onPress={() => console.log("Pressed")} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    marginBottom: 30,
    textAlign: "center",
  },
});

