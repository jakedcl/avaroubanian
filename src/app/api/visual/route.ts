import { NextResponse } from 'next/server';
import { getVisualCollections, getVisualCollection, getPhotographyCollections, getPhotographyCollection } from '@/lib/sanity';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type');
  const collectionId = searchParams.get('collectionId');

  if (type === 'photography') {
    if (collectionId) {
      const collection = await getPhotographyCollection(collectionId);
      return NextResponse.json(collection);
    }
    const collections = await getPhotographyCollections();
    return NextResponse.json(collections);
  }

  if (type === 'visual') {
    if (collectionId) {
      const collection = await getVisualCollection(collectionId);
      return NextResponse.json(collection);
    }
    const collections = await getVisualCollections();
    return NextResponse.json(collections);
  }

  const [photoCollections, visualCollections] = await Promise.all([
    getPhotographyCollections(),
    getVisualCollections(),
  ]);

  return NextResponse.json({
    photography: photoCollections,
    visual: visualCollections,
  });
}