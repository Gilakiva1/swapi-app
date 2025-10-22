import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: { padding: 16 },
  scroll: { backgroundColor: 'white' },
  loadingWrapper: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'white' },
  loadingText: { marginTop: 10 },
  errorWrapper: { flex: 1, padding: 16, backgroundColor: 'white' },
  errorText: { color: 'red', fontSize: 16 },
  emptyWrapper: { flex: 1, padding: 16, backgroundColor: 'white' },
  emptyText: { fontSize: 16 },
});

export default styles;


