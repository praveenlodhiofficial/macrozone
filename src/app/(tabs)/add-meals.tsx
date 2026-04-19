import AddMealForm from "@/components/AddMealForm";
import { globalStyles } from "@/styles/global";
import { Text, ScrollView } from "react-native";

export default function AddMeals() {
    return (
        <ScrollView style={globalStyles.container}>

            <Text style={globalStyles.title}>Add Meals</Text>
            <AddMealForm />
        </ScrollView>
    )
}