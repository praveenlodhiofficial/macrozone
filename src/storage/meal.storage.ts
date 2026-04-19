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

        const mealJson = JSON.stringify([...meals, meal]);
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
                meals.forEach((meal) => {
                    meal.isDeleting = false;
                });
            }
        }
        return meals;
    } catch (error) {
        console.error("Error getting meals:", error);
        return [];
    }
}

export const deleteMeal = async (id: string) => {
    try {
        const existing = await AsyncStorage.getItem(MEALS_KEY);
        let meals: MealProps[] = [];
        if (existing) {
            const parsed = JSON.parse(existing) as unknown;
            if (Array.isArray(parsed)) {
                meals = parsed as MealProps[];
                meals.forEach((meal) => {
                    meal.isDeleting = false;
                });
            }
        }
        const filteredMeals = meals.filter((meal) => meal.id !== id);
        const mealJson = JSON.stringify(filteredMeals);
        await AsyncStorage.setItem(MEALS_KEY, mealJson);
        return true;
    } catch (error) {
        console.error("Error deleting meal:", error);
        return false;
    }
}