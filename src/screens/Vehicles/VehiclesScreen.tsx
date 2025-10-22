import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import styles from './VehiclesScreen.styles';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../../../App';
import VehicleCard from './VehicleCard';
import { Vehicle } from './types';
import { getVehiclesByUrls } from '../../api/swapi';
import Loader from '../../components/Loader/Loader';
import Error from '../../components/Error/Error';

type RouteProps = RouteProp<RootStackParamList, 'Vehicles'>;

const hasMessage = (value: unknown): value is { message: string } =>
  typeof value === 'object' && value !== null && 'message' in value &&
  typeof (value as { message: unknown }).message === 'string';

const VehiclesScreen = () => {
  const route = useRoute<RouteProps>();
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchVehicles = async () => {
      
      if (!route.params?.vehiclesUrls?.length) {
        setLoading(false);
        return;
      }
      
      setLoading(true);
      try {
        const data: Vehicle[] = await getVehiclesByUrls(route.params.vehiclesUrls);
        
        setVehicles(data);
      } catch (err: unknown) {
        const message = hasMessage(err) ? err.message : String(err);
        setError(message);
      } finally {
        setLoading(false);
      }
    };
    fetchVehicles();
  }, [route.params]);

  if (loading) return <Loader text="Loading vehicles..." />;
  
  if (error) return <Error message={error} />;

  if (!vehicles.length) {
    return (
      <View style={styles.emptyWrapper}>
        <Text style={styles.emptyText}>No vehicles found.</Text>
      </View>
    );
  }

  
  return (
    <ScrollView contentContainerStyle={styles.container} style={styles.scroll}>
      {vehicles.map((vehicle, i) => (
        <VehicleCard key={i} vehicle={vehicle} />
      ))}
    </ScrollView>
  );
};

export default VehiclesScreen;
