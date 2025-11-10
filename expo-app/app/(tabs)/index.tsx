import { FlatList, StyleSheet, TouchableHighlight } from "react-native";

import EditScreenInfo from "@/components/EditScreenInfo";
import { Text, View } from "@/components/Themed";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/api";
import { School } from "@/types";

export default function TabOneScreen() {
  // create hook?
  async function getSchools() {
    const { data } = await api.get<School[]>("/schools");
    return data;
  }

  const { data: schools } = useQuery({
    queryKey: ["schools"],
    queryFn: getSchools,
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Schools</Text>
      <FlatList
        data={schools}
        renderItem={({ item }) => (
          <View key={item.id}>
            <Text>
              {item.id} - {item.name}
            </Text>
          </View>
        )}
      />
      <View
        style={styles.separator}
        lightColor="#eee"
        darkColor="rgba(255,255,255,0.1)"
      />
      <EditScreenInfo path="app/(tabs)/index.tsx" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
  },
  separator: {
    marginVertical: 30,
    height: 1,
    width: "80%",
  },
});
