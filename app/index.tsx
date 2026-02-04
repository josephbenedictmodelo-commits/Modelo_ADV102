import { StyleSheet, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={{ flex: 1 }}>
      <View style={styles.green}>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-around",
            width: "100%",
          }}
        >
          <View style={[styles.box, { backgroundColor: "red" }]}></View>
          <View style={[styles.box, { backgroundColor: "red" }]}></View>
        </View>
      </View>

      <View style={styles.red}>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-around",
            marginTop: 130,
          }}
        >
          <View style={[styles.box, { backgroundColor: "green" }]}></View>
          <View style={[styles.box, { backgroundColor: "green" }]}></View>
          <View style={[styles.box, { backgroundColor: "green" }]}></View>
        </View>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-around",
            marginTop: 100,
          }}
        >
          <View style={[styles.box, { backgroundColor: "green" }]}></View>
          <View style={[styles.box, { backgroundColor: "green" }]}></View>
          <View style={[styles.box, { backgroundColor: "green" }]}></View>
        </View>
      </View>
      <View style={styles.blue}>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "flex-end",
            alignItems: "flex-end",
            flex: 1,
          }}
        ></View>
        <View style={[styles.box, { backgroundColor: "green" }]}></View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  green: {
    flex: 5,
    alignItems: "center",
    backgroundColor: "green",
    justifyContent: "center",
  },
  box: {
    width: 40,
    height: 40,
  },
  red: {
    flex: 6,
    backgroundColor: "red",
  },

  blue: {
    backgroundColor: "blue",
    flex: 1,
    alignItems: "flex-end",
  },
});
