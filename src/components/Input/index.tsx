import { TextInput, TextInputProps } from "react-native";
import { styles } from "./style";

type InputProps = TextInputProps & {
  placeholder: string;
};

export function Input(props: InputProps) {
  return (
    <TextInput
      style={styles.container}
      placeholderTextColor="##74798B"
      {...props}
    />
  );
}
