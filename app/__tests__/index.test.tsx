import { http, HttpResponse } from 'msw';

import { server } from '../../test/setup';
import { renderWithClient } from '../../test/utils';
import Index from '../index';

describe('Index', () => {
  it('displays loading message initially', async () => {
    const { getByText } = renderWithClient(<Index />);

    expect(getByText('Loading Pokemon...')).toBeOnTheScreen();
  });

  it('displays Pokemon data on success', async () => {
    const { findByText } = renderWithClient(<Index />);

    expect(await findByText('bulbasaur')).toBeOnTheScreen();
  });

  it('displays no Pokemon message on empty data', async () => {
    server.use(
      http.get('*', () => {
        return HttpResponse.json({ results: [] });
      }),
    );
    const { findByText } = renderWithClient(<Index />);

    expect(await findByText('No Pokemon to display')).toBeOnTheScreen();
  });

  it('displays error message on failure', async () => {
    server.use(
      http.get('*', () => {
        return HttpResponse.error();
      }),
    );

    const { findByText } = renderWithClient(<Index />);

    expect(await findByText(/Error/i)).toBeOnTheScreen();
  });
});
