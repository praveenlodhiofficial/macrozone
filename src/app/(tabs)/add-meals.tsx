import { ScrollView, Text } from "react-native";

import AddMealForm from "@/components/AddMealForm";
import { globalStyles } from "@/styles/global";

export default function AddMeals() {
  return (
    <ScrollView style={globalStyles.container}>
      <Text style={globalStyles.title}>Add Meals</Text>
      <AddMealForm />
    </ScrollView>
  );
}
