import { renderHook, waitFor } from '@testing-library/react-native';
import { http, HttpResponse } from 'msw';

import { server } from '../../test/setup';
import { createWrapper } from '../../test/utils';
import { usePokemon } from '../usePokemon';

describe('usePokemon', () => {
  it('returns success response', async () => {
    const { result } = renderHook(() => usePokemon(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(result.current.data).toBeDefined();
    expect(result.current.error).toBeNull();
  });

  it('returns failure response', async () => {
    server.use(
      http.get('*', () => {
        return HttpResponse.error();
      }),
    );

    const { result } = renderHook(() => usePokemon(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isError).toBe(true));

    expect(result.current.error).toBeDefined();
    expect(result.current.data).toBeUndefined();
  });
});
