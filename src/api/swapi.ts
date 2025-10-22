import { Person, Starship } from '../screens/Person/types';
import { Vehicle } from '../screens/Vehicles/types';

const BASE_URL = 'https://swapi.dev/api';

const getJson = async <T>(url: string): Promise<T> => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return (await res.json()) as T;
};

export const getPersonById = async (id: number): Promise<Person> => {
  return getJson<Person>(`${BASE_URL}/people/${id}/`);
};

export const getStarshipsByUrls = async (urls: string[]): Promise<Starship[]> => {
  if (!urls?.length) return [];
  return Promise.all(urls.map(async (url) => getJson<Starship>(url)));
};

export const getVehiclesByUrls = async (urls: string[]): Promise<Vehicle[]> => {
  if (!urls?.length) return [];
  return Promise.all(urls.map(async (url) => getJson<Vehicle>(url)));
};


