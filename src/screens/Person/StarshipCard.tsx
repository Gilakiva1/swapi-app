import React from 'react';
import { View, Text } from 'react-native';
import { Starship } from './types';
import styles from './StarshipCard.styles';

type Props = { ship: Starship };

const StarshipCard = ({ ship }: Props) => {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{ship.name}</Text>
      <Text>Model: {ship.model}</Text>
      <Text>Manufacturer: {ship.manufacturer}</Text>
      <Text>Crew: {ship.crew}</Text>
      <Text>Passengers: {ship.passengers}</Text>
      <Text>Class: {ship.starship_class}</Text>
    </View>
  );
};

export default StarshipCard;
