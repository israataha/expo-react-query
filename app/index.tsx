import { Text, View } from 'react-native';

import { usePokemon } from '../hooks/usePokemon';

export default function Index() {
  const { data, isPending, isError, error } = usePokemon();

  if (isPending) return <Text>Loading...</Text>;
  if (isError) return <Text>Error: {error.message}</Text>;
  if (!data) return <Text>No data</Text>;

  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      }}>
      {data.map(pokemon => (
        <Text key={pokemon.name}>{pokemon.name}</Text>
      ))}
    </View>
  );
}
