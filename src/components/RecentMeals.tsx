import { StyleSheet, View } from "react-native";
import MealItem from "./ui/meal-item";

export default function RecentMeals() {
    return (
        <View style={styles.container}>
            <MealItem title="Banana Shake" calories={100} protein={10} carbohydrates={10} fat={10} />
            <MealItem title="Eggs" calories={100} protein={10} carbohydrates={10} fat={10} />
            <MealItem title="Chicken" calories={100} protein={10} carbohydrates={10} fat={10} />
            <MealItem title="Salad" calories={100} protein={10} carbohydrates={10} fat={10} />
            <MealItem title="Salad" calories={100} protein={10} carbohydrates={10} fat={10} />
            <MealItem title="Salad" calories={100} protein={10} carbohydrates={10} fat={10} />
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