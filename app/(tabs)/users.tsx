import Styles from "@/constants/appStyles";
import { useEffect, useState } from "react";
import { ActivityIndicator, ScrollView, Text, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch("https://randomuser.me/api/?results=500");
        if (!response.ok) {
          throw new Error("api request failed");
        }
        const data = await response.json();
        setUsers(data.results);
      } catch (err: any) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  if (loading) {
    return <ActivityIndicator size="large" color="#0000ff" />;
  }

  if (error) {
    return <Text>Error: {JSON.stringify(error)}</Text>;
  }

  return (
    <SafeAreaProvider>
      <ScrollView style={Styles.container}>
        <View>
          {users.map((user: any, index: number) => (
            <View style={Styles.view} key={user.login.uuid}>
              <Text>{index + 1}. </Text>
              <Text>
                {" "}
                Name: {user.name.first} {user.name.last}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaProvider>
  );
}
