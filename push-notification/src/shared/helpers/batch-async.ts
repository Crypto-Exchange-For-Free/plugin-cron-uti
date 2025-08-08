import { chunk } from "lodash";

export const processInChunks = async <T>(
  array: Array<Promise<T>>,
  chunkSize: number,
): Promise<Array<PromiseSettledResult<T>>> => {
  const chunkedArray = chunk(array, chunkSize);
  const results: Array<PromiseSettledResult<T>> = [];

  // Process chunks sequentially
  for (const chunk of chunkedArray) {
    const chunkResults = await Promise.allSettled(chunk);
    results.push(...chunkResults);
  }

  return results;
};
