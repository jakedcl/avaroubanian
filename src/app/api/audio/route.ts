import { NextResponse } from 'next/server';
import { getAudioCollections, getAudioCollection } from '@/lib/sanity';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const collectionId = searchParams.get('collectionId');

  if (collectionId) {
    const collection = await getAudioCollection(collectionId);
    return NextResponse.json(collection);
  }

  const collections = await getAudioCollections();
  return NextResponse.json(collections);
}