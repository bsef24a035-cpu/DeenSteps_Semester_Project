import { getCatalog } from './repositories/catalogRepository';
export async function loadCatalog() {
  return getCatalog();
}
