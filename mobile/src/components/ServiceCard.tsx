import React from "react";
import { StyleSheet, View } from "react-native";
import { Card, Text, Button, Chip } from "react-native-paper";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import type { Service } from "@models/models";
import { formatCurrency } from "@utils/format";

interface ServiceCardProps {
  service: Service;
  isSelected?: boolean;
  onPress?: () => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, isSelected, onPress }) => {
  return (
    <Card style={[styles.card, isSelected ? styles.selected : undefined]} onPress={onPress}>
      <Card.Content>
        <View style={styles.header}>
          <Text variant="titleMedium" style={styles.title}>
            {service.name}
          </Text>
          <Chip icon={() => <MaterialCommunityIcons name="clock" size={16} />}> 
            {service.durationMinutes} min
          </Chip>
        </View>
        <Text variant="bodyMedium" style={styles.description} numberOfLines={2}>
          {service.description}
        </Text>
        <Text variant="headlineSmall" style={styles.price}>
          {formatCurrency(service.price)}
        </Text>
      </Card.Content>
      <Card.Actions>
        <Button mode={isSelected ? "contained" : "outlined"} onPress={onPress}>
          {isSelected ? "Selected" : "Choose"}
        </Button>
      </Card.Actions>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
  },
  selected: {
    borderWidth: 2,
    borderColor: "#8B5CF6",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  title: {
    fontWeight: "700",
  },
  description: {
    color: "#6B7280",
    marginBottom: 12,
  },
  price: {
    fontWeight: "700",
    color: "#8B5CF6",
  },
});

export default ServiceCard;
