import { MealItemProps } from "@/types/meal.types";
import { colors } from "@/styles/global";
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { StyleSheet, Text, View } from "react-native";
import DeleteMealButton from "./delete-meal-button";

export default function MealItem({
    id,
    name,
    calories,
    protein,
    carbs,
    fat,
    onMealDeleted,
}: MealItemProps) {
    return (
        <View style={styles.container}>
            <View style={styles.header}>
            <Text style={styles.title}>{name}</Text>
            <DeleteMealButton id={id} onDeleted={onMealDeleted} />
            </View>
            <View style={styles.details}>
            <Text style={styles.text}>{calories} cal</Text>
            <MaterialCommunityIcons name="circle" size={5} color={colors.textSecondary} />
            <Text style={styles.text}>{protein}g Protein</Text>
            <MaterialCommunityIcons name="circle" size={5} color={colors.textSecondary} />
            <Text style={styles.text}>{carbs}g Carbs</Text>
            <MaterialCommunityIcons name="circle" size={5} color={colors.textSecondary} />
            <Text style={styles.text}>{fat}g Fat</Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        paddingHorizontal: 20,
        paddingVertical: 15,
        borderRadius: 10,
        width: '100%',
        height: 'auto',
        justifyContent: 'center',
        alignItems: 'flex-start',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        width: '100%',
    },
    title: {
        fontSize: 16,
        fontWeight: '500',
        color: colors.text,
        marginBottom: 10,
    },
    details: {
        flexDirection: 'row',
        gap: 8,
        alignItems: 'center',
    },
    text: {
        fontSize: 12,
        fontWeight: '400',
        color: colors.textSecondary,
    }
})