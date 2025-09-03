import { setupServer } from 'msw/node';

import { handlers } from './handlers';
import { testQueryClient } from './utils';

export const server = setupServer(...handlers);

beforeAll(() => server.listen());
afterEach(() => {
  server.resetHandlers();
  testQueryClient.clear();
});
afterAll(() => server.close());
