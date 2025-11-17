import React from "react";
import { Button as PaperButton, ButtonProps as PaperButtonProps } from "react-native-paper";

export type ButtonProps = PaperButtonProps & {
  fullWidth?: boolean;
};

const Button: React.FC<ButtonProps> = ({ fullWidth = true, style, ...props }) => {
  return (
    <PaperButton
      mode="contained"
      style={[fullWidth ? { width: "100%" } : undefined, style]}
      contentStyle={{ paddingVertical: 8 }}
      labelStyle={{ fontWeight: "600" }}
      {...props}
    />
  );
};

export default Button;
