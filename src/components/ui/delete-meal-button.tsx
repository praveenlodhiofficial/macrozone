import { deleteMeal } from "@/storage/meal.storage";
import { colors } from "@/styles/global";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Alert, TouchableOpacity } from "react-native";
import { useToast } from "react-native-toast-notifications";

type DeleteMealButtonProps = {
    id: string;
    onDeleted?: () => void;
};

export default function DeleteMealButton({ id, onDeleted }: DeleteMealButtonProps) {
    const toast = useToast();
    const handleDeleteMeal = () => {
        Alert.alert(
            "Delete Meal",
            "Are you sure you want to delete this meal?",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Delete",
                    style: "destructive",
                    onPress: async () => {
                        const ok = await deleteMeal(id);
                        toast.show("Meal deleted successfully", {
                            type: "success",
                        });
                        if (ok) onDeleted?.();
                    },
                },
            ],
            {
                cancelable: true,
            }
        )
    }
    return (
        <TouchableOpacity activeOpacity={0.8} onPress={handleDeleteMeal}>
            <MaterialCommunityIcons name="delete" size={20} color={colors.alert} /> 
        </TouchableOpacity>
    )
}