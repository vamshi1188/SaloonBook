import React from "react";
import { View, StyleSheet } from "react-native";
import { IconButton, Text } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";

interface HeaderProps {
  title: string;
  subtitle?: string;
  canGoBack?: boolean;
}

const Header: React.FC<HeaderProps> = ({ title, subtitle, canGoBack = true }) => {
  const navigation = useNavigation<NativeStackNavigationProp<any>>();

  return (
    <View style={styles.container}>
      {canGoBack ? (
        <IconButton icon="arrow-left" size={24} onPress={() => navigation.goBack()} />
      ) : (
        <View style={styles.spacer} />
      )}
      <View style={styles.textContainer}>
        <Text variant="titleLarge" style={styles.title}>
          {title}
        </Text>
        {subtitle ? (
          <Text variant="bodyMedium" style={styles.subtitle}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      <View style={styles.spacer} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  textContainer: {
    flex: 1,
    alignItems: "center",
  },
  title: {
    fontWeight: "700",
  },
  subtitle: {
    color: "#737373",
  },
  spacer: {
    width: 48,
  },
});

export default Header;
