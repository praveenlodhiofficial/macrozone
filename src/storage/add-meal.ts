import { MealProps } from "@/types/meal.types";
import AsyncStorage from "@react-native-async-storage/async-storage";

const MEALS_KEY = "meals";

export const addMeal = async (meal: MealProps) => {
    try {
        const existing = await AsyncStorage.getItem(MEALS_KEY);
        let meals: MealProps[] = [];
        if (existing) {
            const parsed = JSON.parse(existing) as unknown;
            if (Array.isArray(parsed)) {
                meals = parsed as MealProps[];
            }
        }

        const mealJson = JSON.stringify([meal, ...meals]);
        await AsyncStorage.setItem(MEALS_KEY, mealJson);
        return true;
    } catch (error) {
        console.error("Error adding meal:", error);
        return false;
    }
};

export const getMeals = async () => {
    try {
        const existing = await AsyncStorage.getItem(MEALS_KEY);
        let meals: MealProps[] = [];
        if (existing) {
            const parsed = JSON.parse(existing) as unknown;
            if (Array.isArray(parsed)) {
                meals = parsed as MealProps[];
            }
        }
        return meals;
    } catch (error) {
        console.error("Error getting meals:", error);
        return [];
    }
}