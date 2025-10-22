import React from 'react';
import { View, Text } from 'react-native';
import { Vehicle } from './types';
import styles from './VehicleCard.styles';

type Props = { vehicle: Vehicle };

const VehicleCard = ({ vehicle }: Props) => {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{vehicle.name}</Text>
      <Text>Model: {vehicle.model}</Text>
      <Text>Manufacturer: {vehicle.manufacturer}</Text>
      <Text>Crew: {vehicle.crew}</Text>
      <Text>Passengers: {vehicle.passengers}</Text>
      <Text>Class: {vehicle.vehicle_class}</Text>
    </View>
  );
};

export default VehicleCard;
