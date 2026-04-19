import { StyleSheet, View } from "react-native";
import MealItem from "./ui/meal-item";

export default function RecentMeals() {
    return (
        <View style={styles.container}>
            <MealItem name="Banana Shake" calories={100} protein={10} carbs={10} fat={10} />
            <MealItem name="Eggs" calories={100} protein={10} carbs={10} fat={10} />
            <MealItem name="Chicken" calories={100} protein={10} carbs={10} fat={10} />
            <MealItem name="Salad" calories={100} protein={10} carbs={10} fat={10} />
            <MealItem name="Salad" calories={100} protein={10} carbs={10} fat={10} />
            <MealItem name="Salad" calories={100} protein={10} carbs={10} fat={10} />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
    }
})