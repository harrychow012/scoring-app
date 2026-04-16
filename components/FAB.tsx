import { Text, Pressable, StyleSheet } from "react-native";
import React from "react";

interface Props {
  label: string;
  onPress: () => void;
  onLongPress?: () => void;
}

export default function FAB({ label, onPress, onLongPress }: Props) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.floatingButton,
        pressed ? { opacity: 0.75 } : { opacity: 1 },
      ]}
      onPress={onPress}
      onLongPress={onLongPress}
    >
      <Text style={styles.text}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  floatingButton: {
    backgroundColor: "#001ba3",
    padding: 20,
    borderRadius: 20,
    elevation: 5,
    marginVertical: 10,
    alignItems: "center",
  },
  text: {
    color: "#ffffff",
    fontSize: 20,
  },
});
