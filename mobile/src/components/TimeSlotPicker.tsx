import React from "react";
import { View, StyleSheet, FlatList } from "react-native";
import { Chip, Text } from "react-native-paper";
import type { TimeSlot } from "@models/models";

interface TimeSlotPickerProps {
  slots: TimeSlot[];
  selectedSlot?: string;
  onSelect: (slot: TimeSlot) => void;
}

const TimeSlotPicker: React.FC<TimeSlotPickerProps> = ({ slots, selectedSlot, onSelect }) => {
  return (
    <View style={styles.container}>
      <Text variant="labelMedium" style={styles.label}>
        Available time slots
      </Text>
      <FlatList<TimeSlot>
        data={slots}
        keyExtractor={(item) => item.value}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <Chip
            mode={item.value === selectedSlot ? "flat" : "outlined"}
            selected={item.value === selectedSlot}
            disabled={!item.isAvailable}
            style={[styles.chip, !item.isAvailable && styles.disabledChip]}
            textStyle={item.value === selectedSlot ? styles.selectedText : undefined}
            onPress={() => onSelect(item)}
          >
            {item.label}
          </Chip>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 12,
  },
  label: {
    marginBottom: 8,
  },
  listContent: {
    paddingVertical: 8,
  },
  chip: {
    marginRight: 12,
  },
  disabledChip: {
    opacity: 0.4,
  },
  selectedText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
});

export default TimeSlotPicker;
