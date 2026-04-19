import MealItem from "@/components/ui/meal-item";
import { globalStyles } from "@/styles/global";
import { MealProps } from "@/types/meal.types";
import { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { getMeals } from "@/storage/add-meal";

export default function AllMeals() {
    const [meals, setMeals] = useState<MealProps[]>([]);

    useEffect(() => {
        const fetchMeals = async () => {
            const result = await getMeals();
            setMeals(result);
        }
        fetchMeals();
    }, []);

    return (
        <View style={globalStyles.container}>
            <Text style={globalStyles.title}>All Meals</Text>
            <FlatList
                style={styles.list}
                contentContainerStyle={styles.listContent}
                data={meals}
                renderItem={({ item }) => <MealItem {...item} />}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    list: {
        marginTop: 20,
        height: '100%',
        gap: 10,
        flex: 1,
    },
    listContent: {
        gap: 10,
    }
})