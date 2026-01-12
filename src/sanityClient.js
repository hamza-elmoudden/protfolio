import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url';

export const client = createClient({
  projectId: VITE_process.env.projectId,
  dataset: VITE_process.env.dataset,
  apiVersion: VITE_process.env.apiVersion,
  token: VITE_process.env.token,
  useCdn: true
})


const builder = imageUrlBuilder(client);

export const urlFor = (source) => builder.image(source);