import { addMeal } from "@/storage/add-meal";
import { colors } from "@/styles/global";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

export default function AddMealForm() {
    const [mealName, setMealName] = useState('');
    const [calories, setCalories] = useState('');
    const [protein, setProtein] = useState('');
    const [carbs, setCarbs] = useState('');
    const [fat, setFat] = useState('');

    const handleAddMeal = async () => {
        console.log(mealName, calories, protein, carbs, fat);
        const meal = {
            name: mealName,
            calories: Number(calories),
            protein: Number(protein),
            carbs: Number(carbs),
            fat: Number(fat),
        }

        const result = await addMeal(meal);
        console.log(result);
    }

    return (
        <View style={styles.container}>
            <TextInput
                value={mealName}
                onChangeText={setMealName}
                placeholder="Meal Name"
                placeholderTextColor={colors.textSecondary}
                style={styles.input}
            />

            <View style={styles.nutrients}>
                <TextInput
                    value={calories}
                    onChangeText={setCalories}
                    style={styles.inputNutrients}
                    keyboardType="numeric"
                    placeholder="Calories (g)"
                    placeholderTextColor={colors.textSecondary}
                />

                <TextInput
                    value={protein}
                    onChangeText={setProtein}
                    style={styles.inputNutrients}
                    keyboardType="numeric"
                    placeholder="Protein (g)"
                    placeholderTextColor={colors.textSecondary}
                />

                <TextInput
                    value={carbs}
                    onChangeText={setCarbs} 
                    style={styles.inputNutrients}
                    keyboardType="numeric"
                    placeholder="Carbs (g)"
                    placeholderTextColor={colors.textSecondary}
                />

                <TextInput
                    value={fat}
                    onChangeText={setFat}
                    style={styles.inputNutrients}
                    keyboardType="numeric"
                    placeholder="Fat (g)"
                    placeholderTextColor={colors.textSecondary}
                />
            </View>

            <Pressable style={styles.button} onPress={handleAddMeal}>
                <Text style={styles.buttonText}>Add Meal</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        gap: 14,
        marginTop: 20,
    },

    input: {
        backgroundColor: "rgba(255, 255, 255, 0.1)",
        borderRadius: 10,
        paddingHorizontal: 10,
        paddingVertical: 12,
        fontSize: 16,
        color: colors.text,
    },

    nutrients: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
        gap: 14,
    },

    inputNutrients: {
        backgroundColor: "rgba(255, 255, 255, 0.1)",
        borderRadius: 10,
        paddingHorizontal: 10,
        paddingVertical: 12,
        fontSize: 16,
        width: "48%",
        color: colors.text,
    },
    button: {
        backgroundColor: colors.primary,
        borderRadius: 10,
        paddingVertical: 12,
        paddingHorizontal: 20,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 10,
    },
    buttonText: {
        color: 'black',
        fontSize: 16,
        fontWeight: '500',
    },
});