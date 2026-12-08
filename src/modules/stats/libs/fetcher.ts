/**
 * Requests the URL and returns the JSON body. Throws on an error status.
 */
export default async function fetcher(url: string) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
  return response.json();
}
