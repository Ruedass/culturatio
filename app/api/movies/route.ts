import { NextRequest, NextResponse } from "next/server";

const TMDB_KEY = process.env.TMDB_API_KEY;
const BASE = "https://api.themoviedb.org/3";

export async function GET(req: NextRequest) {
  if (!TMDB_KEY) return NextResponse.json([], { status: 503 });

  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q");

  const url = q
    ? `${BASE}/search/movie?api_key=${TMDB_KEY}&query=${encodeURIComponent(q)}&language=es-ES`
    : `${BASE}/discover/movie?api_key=${TMDB_KEY}&language=es-ES&sort_by=vote_average.desc&vote_count.gte=200&with_original_language=es|en|fr|it|de`;

  try {
    const res = await fetch(url, { next: { revalidate: 3600 } });
    const data = await res.json();
    const items = (data.results || []).slice(0, 12).map((m: any) => ({
      id: String(m.id),
      type: "movie",
      title: m.title,
      original: m.original_title,
      description: m.overview?.slice(0, 250) || "",
      cover: m.poster_path ? `https://image.tmdb.org/t/p/w342${m.poster_path}` : null,
      year: m.release_date?.slice(0, 4),
      rating: m.vote_average?.toFixed(1),
      categories: [],
    }));
    return NextResponse.json(items);
  } catch (e) {
    return NextResponse.json([], { status: 500 });
  }
}
