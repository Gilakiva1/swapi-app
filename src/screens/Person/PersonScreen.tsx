import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, Button } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../App';
import { getPersonById, getStarshipsByUrls } from '../../api/swapi';
import StarshipCard from './StarshipCard';
import { Person, Starship } from './types';
import styles from './PersonScreen.styles';
import Loader from '../../components/Loader/Loader';
import Error from '../../components/Error/Error';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Person'>;

const hasMessage = (value: unknown): value is { message: string } =>
  typeof value === 'object' && value !== null && 'message' in value &&
  typeof (value as { message: unknown }).message === 'string';

const PersonScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const [person, setPerson] = useState<Person | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [starships, setStarships] = useState<Starship[]>([]);

  useEffect(() => {
    const fetchPerson = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getPersonById(1);
        setPerson(data);
      } catch (err: unknown) {
        const message = hasMessage(err) ? err.message : String(err);
        setError(message);
      } finally {
        setLoading(false);
      }
    };
    fetchPerson();
  }, []);

  useEffect(() => {
    const fetchStarships = async () => {
      if (!person?.starships?.length) return;
      const ships: Starship[] = await getStarshipsByUrls(person.starships);
      setStarships(ships);
    };
    fetchStarships();
  }, [person]);

  if (loading) return <Loader text="Loading person..." />;

  if (error) return <Error message={error} />;
  
  if (!person) {
    return <Text style={styles.empty}>No data available</Text>;
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{person.name}</Text>
      <View style={styles.info}>
        <Text>Height: {person.height}</Text>
        <Text>Mass: {person.mass}</Text>
        <Text>Hair Color: {person.hair_color}</Text>
        <Text>Skin Color: {person.skin_color}</Text>
        <Text>Eye Color: {person.eye_color}</Text>
        <Text>Birth Year: {person.birth_year}</Text>
        <Text>Gender: {person.gender}</Text>
      </View>
      <Text style={styles.sectionTitle}>Starships</Text>
      {!starships.length ? (
        <Text>No starships found.</Text>
      ) : (
        starships.map((ship, i) => <StarshipCard key={i} ship={ship} />)
      )}
      <View style={styles.vehiclesButtonWrapper}>
        <Button
          title="View Vehicles"
          onPress={() =>
            navigation.navigate('Vehicles', { vehiclesUrls: person.vehicles })
          }
        />
      </View>
    </ScrollView>
  );
};

export default PersonScreen;
