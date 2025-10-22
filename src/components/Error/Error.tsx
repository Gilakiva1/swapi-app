import React from 'react';
import { View, Text } from 'react-native';
import styles from './Error.styles';

type Props = {
  message: string;
};

const Error: React.FC<Props> = ({ message }) => {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.text}>Error: {message}</Text>
    </View>
  );
};

export default Error;


