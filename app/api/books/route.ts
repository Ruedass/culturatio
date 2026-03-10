import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q") || "filosofía literatura";

  try {
    const res = await fetch(
      `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(q)}&maxResults=12&langRestrict=es&printType=books&orderBy=relevance`
    );
    const data = await res.json();
    const items = (data.items || []).map((item: any) => ({
      id: item.id,
      type: "book",
      title: item.volumeInfo.title,
      author: item.volumeInfo.authors?.[0] || "Desconocido",
      description: item.volumeInfo.description?.slice(0, 250) || "",
      cover: item.volumeInfo.imageLinks?.thumbnail?.replace("http:", "https:") || null,
      year: item.volumeInfo.publishedDate?.slice(0, 4),
      categories: item.volumeInfo.categories || [],
      link: item.volumeInfo.infoLink,
      rating: item.volumeInfo.averageRating,
    }));
    return NextResponse.json(items);
  } catch (e) {
    return NextResponse.json([], { status: 500 });
  }
}
