import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={
        styles.view
      }
    >
      <Text>login</Text>
      
    </View>
  );
}

const styles = StyleSheet.create({
  link: {
    color: "blue",
    fontSize: 16,
    width: 100,
    height: 40,
    backgroundColor: "lightgray",
    textAlign: "center",
    lineHeight: 40,
    borderRadius: 5,
    marginTop: 20,
  },
  view: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});