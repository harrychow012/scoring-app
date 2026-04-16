import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import FAB from "./components/FAB";

export default function App() {
  const [teamA, setTeamA] = useState(0);
  const [teamB, setTeamB] = useState(0);

  const getColorA = () => {
    if (teamA > teamB) return "green";
    if (teamA < teamB) return "red";
    return "black";
  };
  const getColorB = () => {
    if (teamB > teamA) return "green";
    if (teamB < teamA) return "red";
    return "black";
  };
  return (
    <View style={styles.container}>
      <View style={styles.team}>
        <Text style={styles.title}>Equipo A</Text>
        <Text style={[styles.score, { color: getColorA() }]}>{teamA}</Text>

        <View style={styles.buttonsRow}>
          <FAB label="+1" onPress={() => setTeamA(teamA + 1)} />
          <FAB
            label="-1"
            onPress={() => {
              if (teamA > 0) setTeamA(teamA - 1);
            }}
          />
        </View>
      </View>
      <View style={styles.resetContainer}>
        <FAB
          label="Reset"
          onPress={() => {
            setTeamA(0);
            setTeamB(0);
          }}
        />
      </View>
      <View style={styles.team}>
        <Text style={styles.title}>Equipo B</Text>
        <Text style={[styles.score, { color: getColorB() }]}>{teamB}</Text>

        <View style={styles.buttonsRow}>
          <FAB label="+1" onPress={() => setTeamB(teamB + 1)} />
          <FAB
            label="-1"
            onPress={() => {
              if (teamB > 0) setTeamB(teamB - 1);
            }}
          />
        </View>
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  team: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 20,
    marginBottom: 10,
  },
  buttonsRow: {
    flexDirection: "row",
    gap: 10,
  },
  score: {
    fontSize: 80,
    fontWeight: "bold",
    marginBottom: 20,
  },
  resetContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#ccc",
  },
});
