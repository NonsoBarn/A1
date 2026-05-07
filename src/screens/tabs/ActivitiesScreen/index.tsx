import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AppText } from "@/src/shared/components";

export default function ActivitiesScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <AppText weight="bold" size="4xl">Activities</AppText>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fff" },
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
});
