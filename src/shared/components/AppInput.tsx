import { Pressable, StyleSheet, Text, TextInput, TextInputProps, View } from "react-native";

import { FontSizes, Fonts } from "@/src/shared/constants";
import { Colors } from "@/src/shared/constants";
import { useTheme } from "@/src/shared/theme";

interface AppInputProps extends TextInputProps {
  label?: string;
  error?: string;
  rightElement?: React.ReactNode;
}

export function AppInput({ label, error, rightElement, style, ...props }: AppInputProps) {
  const theme = useTheme();
  return (
    <View style={styles.wrapper}>
      {label ? (
        <Text style={[styles.label, { color: theme.text }]}>{label}</Text>
      ) : null}
      <View
        style={[
          styles.inputRow,
          { backgroundColor: theme.input, borderColor: error ? Colors.error : theme.border },
        ]}
      >
        <TextInput
          style={[styles.input, { color: theme.heading }, style]}
          placeholderTextColor={theme.placeholder}
          {...props}
        />
        {rightElement ? <View style={styles.right}>{rightElement}</View> : null}
      </View>
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: 6 },
  label: {
    fontFamily: Fonts.medium,
    fontSize: FontSizes.sm,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 14,
    gap: 8,
  },
  input: {
    flex: 1,
    fontFamily: Fonts.regular,
    fontSize: FontSizes.sm,
    padding: 0,
  },
  right: { flexShrink: 0 },
  errorText: {
    fontFamily: Fonts.regular,
    fontSize: FontSizes.xs,
    color: Colors.error,
  },
});
