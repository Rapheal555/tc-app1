import Styles from "@/constants/appStyles";
import axiosInstance from "@/services/axiosInstance";
import { useEffect, useState } from "react";
import { ActivityIndicator, Image, ScrollView, Text, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState();

  useEffect(() => {
    // const fetchUsers = async () => {
    //   try {
    //     const response = await fetch("https://randomuser.me/api/?results=50");
    //     if (!response.ok) {
    //       throw new Error("api request failed");
    //     }
    //     const data = await response.json();
    //     setUsers(data.results);
    //   } catch (err: any) {
    //     setError(err);
    //   } finally { 
    //     setLoading(false);
    //   }
    // };
    // fetchUsers();
 
    axiosInstance
      .get("/?results=100")
      .then((response) => {
        setUsers(response.data.results);
        setLoading(false);
      })
      .catch((error) => {
        setError(error);
        setLoading(false);
      });
    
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
              <Image source={{ uri: user.picture.large }} width={50} height={50} />
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaProvider>
  );
}
