import { getCollection } from 'astro:content';
import { demos } from './demos';

/** Every entry, in the order of the demo registry. */
export async function getProblems() {
  const order = Object.keys(demos);
  return (await getCollection('problems')).sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
}
