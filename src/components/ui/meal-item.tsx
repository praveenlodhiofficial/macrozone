import { colors } from "@/styles/global";
import { StyleSheet, Text, View } from "react-native";
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

type MealItemProps = {
    title: string;
    calories: number;
    protein: number;
    carbohydrates: number;
    fat: number;
}

export default function MealItem({ title, calories, protein, carbohydrates, fat }: MealItemProps) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>{title}</Text>
            <View style={styles.details}>
            <Text style={styles.text}>{calories} cal</Text>
            <MaterialCommunityIcons name="circle" size={5} color={colors.textSecondary} />
            <Text style={styles.text}>{protein}g Protein</Text>
            <MaterialCommunityIcons name="circle" size={5} color={colors.textSecondary} />
            <Text style={styles.text}>{carbohydrates}g Carbs</Text>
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