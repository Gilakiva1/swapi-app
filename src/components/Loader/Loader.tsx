import React from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import styles from './Loader.styles';

type Props = {
  text?: string;
};

const Loader: React.FC<Props> = ({ text }) => {
  return (
    <View style={styles.wrapper}>
      <ActivityIndicator size="large" color="#0000ff" />
      {text ? <Text style={styles.text}>{text}</Text> : null}
    </View>
  );
};

export default Loader;


