import React from "react";
import { ImageBackground, StyleSheet, View } from "react-native";
import { Card, Text, Button } from "react-native-paper";
import type { Salon } from "@models/models";
import { MaterialCommunityIcons } from "@expo/vector-icons";

interface SalonCardProps {
  salon: Salon;
  onPress?: () => void;
}

const SalonCard: React.FC<SalonCardProps> = ({ salon, onPress }) => {
  return (
    <Card style={styles.card} onPress={onPress}>
      {salon.imageUrl ? (
        <ImageBackground source={{ uri: salon.imageUrl }} style={styles.image}>
          <View style={styles.badge}>
            <MaterialCommunityIcons name="star" size={14} color="#FBBF24" />
            <Text variant="labelMedium" style={styles.badgeText}>
              {salon.rating.toFixed(1)}
            </Text>
          </View>
        </ImageBackground>
      ) : null}
      <Card.Content>
        <Text variant="titleMedium" style={styles.title}>
          {salon.name}
        </Text>
        <Text variant="bodyMedium" style={styles.subtitle} numberOfLines={2}>
          {salon.description}
        </Text>
        <View style={styles.meta}>
          <MaterialCommunityIcons name="map-marker" size={16} color="#8B5CF6" />
          <Text variant="bodySmall" style={styles.metaText}>
            {salon.address}
          </Text>
        </View>
        {salon.distanceInKm ? (
          <Text variant="labelSmall" style={styles.distance}>
            {salon.distanceInKm.toFixed(1)} km away
          </Text>
        ) : null}
      </Card.Content>
      <Card.Actions>
        <Button onPress={onPress} mode="contained-tonal">
          View details
        </Button>
      </Card.Actions>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
    overflow: "hidden",
  },
  image: {
    height: 160,
    justifyContent: "flex-end",
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    margin: 12,
    backgroundColor: "rgba(0,0,0,0.6)",
  },
  badgeText: {
    color: "#fff",
    marginLeft: 6,
  },
  title: {
    marginBottom: 4,
    fontWeight: "700",
  },
  subtitle: {
    color: "#6B7280",
    marginBottom: 12,
  },
  meta: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  metaText: {
    marginLeft: 4,
  },
  distance: {
    color: "#8B5CF6",
    fontWeight: "600",
  },
});

export default SalonCard;
