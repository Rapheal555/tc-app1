import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    padding: 16,
    // backgroundColor: "green",
  },

  view: {
    display: "flex",
    flexDirection: "row",
  },

  heading: {
    flex: 4,
    // color: "white",
    fontSize: 24,
    fontWeight: "bold",
  },

  text: {
    flex: 1,
    // color: "white",
    fontSize: 16,
  },

  textInput: {
    borderWidth: 1,
    borderColor: "gray",
    borderRadius: 20,
    padding: 8,
    fontSize: 16,
  },

  label: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 4,
  },

});
