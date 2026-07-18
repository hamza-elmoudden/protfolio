import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url';

const projectId = import.meta.env.VITE_projectId;
const dataset = import.meta.env.VITE_dataset;
const apiVersion = import.meta.env.VITE_apiVersion;

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  token:import.meta.env.VITE_token,
  useCdn: false, // read-only client, no token needed
})


const builder = imageUrlBuilder(client);

export const urlFor = (source) => builder.image(source);