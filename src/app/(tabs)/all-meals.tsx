import MealItem from "@/components/ui/meal-item";
import { getMeals } from "@/storage/meal.storage";
import { globalStyles } from "@/styles/global";
import { MealProps } from "@/types/meal.types";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

export default function AllMeals() {
    const [meals, setMeals] = useState<MealProps[]>([]);

    const loadMeals = useCallback(async () => {
        const result = await getMeals();
        setMeals(
            result.sort(
                (a, b) =>
                    new Date(b.createdAt).getTime() -
                    new Date(a.createdAt).getTime()
            )
        );
    }, []);

    useFocusEffect(
        useCallback(() => {
            void loadMeals();
        }, [loadMeals])
    );

    return (
        <View style={globalStyles.container}>
            <Text style={globalStyles.title}>All Meals</Text>
            <FlatList
                style={styles.list}
                contentContainerStyle={styles.listContent}
                data={meals}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <MealItem
                        {...item}
                        isDeleting={item.isDeleting}
                        onMealDeleted={loadMeals}
                    />
                )}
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