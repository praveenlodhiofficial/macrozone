export type MealProps = {
    id: string;
    name: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    createdAt: Date;
    isDeleting?: boolean;
};

export type MealItemProps = MealProps & { onMealDeleted?: () => void };
