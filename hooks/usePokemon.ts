import { useQuery } from '@tanstack/react-query';

import { Pokemon } from '@/types';

export const usePokemon = () => {
  return useQuery<Pokemon[]>({
    queryKey: ['pokemon'],
    queryFn: async () => {
      const response = await fetch('https://pokeapi.co/api/v2/pokemon/');
      const data = await response.json();
      return data.results;
    },
  });
};
