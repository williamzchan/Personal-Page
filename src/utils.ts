export const getImageUrl = (path: string): string => {
  return `/assets/${path}`; // Ensure path matches working format
  //return new URL(`/assets/${path}`, import.meta.url).href; doesn't work

};

export default getImageUrl;