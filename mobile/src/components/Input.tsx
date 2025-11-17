import React from "react";
import { TextInput, TextInputProps } from "react-native-paper";

export type InputProps = TextInputProps;

const Input: React.FC<InputProps> = (props) => {
  return (
    <TextInput
      mode="outlined"
      style={{ marginBottom: 12 }}
      outlineColor="#E4E4F7"
      activeOutlineColor="#8B5CF6"
      {...props}
    />
  );
};

export default Input;
