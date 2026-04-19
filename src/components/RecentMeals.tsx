import { getMeals } from "@/storage/meal.storage";
import { MealProps } from "@/types/meal.types";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useState } from "react";
import { StyleSheet, View } from "react-native";
import MealItem from "./ui/meal-item";

export default function RecentMeals() {
    const [meals, setMeals] = useState<MealProps[]>([]);

    const loadMeals = useCallback(async () => {
        const result = await getMeals();
        setMeals(
            result
                .sort(
                    (a, b) =>
                        new Date(b.createdAt).getTime() -
                        new Date(a.createdAt).getTime()
                )
                .slice(0, 2)
        );
    }, []);

    useFocusEffect(
        useCallback(() => {
            void loadMeals();
        }, [loadMeals])
    );

    return (
        <View style={styles.list}>
            {meals.map((item) => (
                <MealItem
                    key={item.id}
                    {...item}
                    isDeleting={item.isDeleting}
                    onMealDeleted={loadMeals}
                />
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    list: {
        marginTop: 20,
        gap: 10,
        width: "100%",
    },
});
