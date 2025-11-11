import { useLocalSearchParams } from "expo-router";
import { Text } from "react-native";

export default function ClassDetail() {
  const { id } = useLocalSearchParams();
  return <Text>Class id: {id}</Text>;
}
