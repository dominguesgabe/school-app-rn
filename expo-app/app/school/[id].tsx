import { useLocalSearchParams } from "expo-router";
import { Text } from "react-native";

export default function SchoolDetail() {
  const { id } = useLocalSearchParams();
  return <Text>School id: {id}</Text>;
}
