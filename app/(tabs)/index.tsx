import {
  Image,
  Text,
  ScrollView,
  Pressable,
  SafeAreaView,
} from "react-native";

export default function HomeScreen() {
  return (
    <SafeAreaView>
      <ScrollView>
        <Text style={{ color: "black", fontSize: 40 }}>Hello</Text>
        <Image
          // source={{ uri: "https://reactnative.dev/docs/assets/p_cat2.png" }}
          source={require("@/assets/images/react-logo.png")}
          style={{ width: 200, height: 200 }}
        />
        <Image
          // source={{ uri: "https://reactnative.dev/docs/assets/p_cat2.png" }}
          source={require("@/assets/images/react-logo.png")}
          style={{ width: 200, height: 200 }}
        />

        <Pressable>
          <Text style={{ color: "black", fontSize: 40 }}>Hello</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
