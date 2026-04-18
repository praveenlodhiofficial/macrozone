import { colors } from "@/styles/global";
import { StyleSheet, Text, View } from "react-native";

type MacroCardProps = {
    label: string;
    value: string;
    goal: string;
}

export default function MacroCard({ label, value, goal }: MacroCardProps) {
    return (
        <View style={styles.card}>
            <Text style={styles.label}>{label}</Text>
            <Text style={styles.value}>{value}</Text>
            <Text style={styles.goal}>{goal}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        paddingHorizontal: 20,
        paddingVertical: 15,
        borderRadius: 10,
        width: '48%',
        height: 'auto',
        justifyContent: 'center',
        alignItems: 'flex-start',
    },
    label: {
        fontSize: 12,
        fontWeight: '400',
        color: colors.textSecondary,
    },
    value: {
        fontSize: 30,
        fontWeight: '800',
        color: colors.text,
        marginBottom: 2,
    },
    goal: {
        fontSize: 12,
        fontWeight: '400',
        color: colors.textSecondary,
    }
})