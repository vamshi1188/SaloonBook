import { MD3LightTheme, MD3Theme } from "react-native-paper";

const primaryColor = "#8B5CF6";
const secondaryColor = "#F97316";

export const theme: MD3Theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: primaryColor,
    secondary: secondaryColor,
    background: "#F5F5F5",
    surface: "#FFFFFF",
    surfaceVariant: "#ECEBFF",
    outline: "#D0D5DD",
  },
  roundness: 14,
};

export const spacing = (value: number): number => value * 8;
