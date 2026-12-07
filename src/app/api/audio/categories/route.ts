import { NextResponse } from 'next/server';
import { getAudioCategoryNames } from '@/lib/sanity';

export async function GET() {
  const categories = await fetchAudioCategories();
  return NextResponse.json(categories);
}

async function fetchAudioCategories() {
  const result = await getAudioCategoryNames();

  const categories = result.map((category) => ({
    _id: category,
    title: category.charAt(0).toUpperCase() + category.slice(1),
    slug: { current: category },
  }));

  if (categories.length === 0) {
    return [{ _id: 'music', title: 'Music', slug: { current: 'music' } }];
  }

  return categories;
}