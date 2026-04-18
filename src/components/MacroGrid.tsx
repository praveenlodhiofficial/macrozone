import { StyleSheet, View } from "react-native";
import MacroCard from "./ui/macro-card";

export default function MacroGrid() {
    return (
        <View style={styles.grid}>
            <MacroCard label="Calories" value="0g" goal="/2000g" />
            <MacroCard label="Protein" value="0g" goal="/150g" />
            <MacroCard label="Carbohydrates" value="0g" goal="/250g" />
            <MacroCard label="Fat" value="0g" goal="/65g" />
        </View>
    )
}

const styles = StyleSheet.create({
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
    }
})