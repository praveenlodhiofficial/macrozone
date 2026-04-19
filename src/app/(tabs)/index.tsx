import { ScrollView, Text } from "react-native";

import HomeHeader from "@/components/HomeHeader";
import MacroGrid from "@/components/MacroGrid";
import RecentMeals from "@/components/RecentMeals";

import { globalStyles } from "../../styles/global";

export default function Index() {
  return (
    <ScrollView style={globalStyles.container}>
      <Text style={globalStyles.title}>MacroZone</Text>
      <HomeHeader />
      <MacroGrid />

      <Text style={globalStyles.sectionTitle}>Recent Meals</Text>
      <RecentMeals />
    </ScrollView>
  );
}
