import { View, Text, TouchableOpacity } from "react-native";
import { styles } from "./styles";
import { Trash2 } from "lucide-react-native";

import { StatusIcon } from "../StatusIcon";
import { FilterStatus } from "@/types/FilterStatus";

type ItemData = {
  status: FilterStatus;
  description: string;
};
type ItemProps = {
  data: ItemData;
  onRemove: () => void;
  onToggleStatus: () => void;
};

export function Item({ data, onRemove, onToggleStatus }: ItemProps) {
  return (
    <View style={styles.container}>
      <TouchableOpacity activeOpacity={0.8} onPress={onToggleStatus}>
        <StatusIcon status={data.status} />
      </TouchableOpacity>

      <Text style={styles.description}>{data.description}</Text>

      <TouchableOpacity activeOpacity={0.8} onPress={onRemove}>
        <Trash2 size={18} color="#828282" />
      </TouchableOpacity>
    </View>
  );
}
