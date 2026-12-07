import { mockData } from '../../data/mockData';

// Async contract stays the same when a real API replaces the mock data.
export async function getCatalog() {
  return mockData;
}
