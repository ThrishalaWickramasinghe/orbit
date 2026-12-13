// Shapes returned by the Spaceflight News API (v4). Field names match the API.
export type Article = {
  id: number;
  title: string;
  url: string;
  image_url: string;
  news_site: string;
  summary: string;
  published_at: string;
  authors: { name: string }[];
  featured: boolean;
};

// Keep only the fields the app uses. The API sends extra ones (launches,
// events, ...) that we don't want to store with favourites.
export function toArticle(article: Article): Article {
  const { id, title, url, image_url, news_site, summary, published_at, authors, featured } =
    article;
  return { id, title, url, image_url, news_site, summary, published_at, authors, featured };
}

// One page of the /articles/ list. `next` is null on the last page.
export type ArticlesPage = {
  count: number;
  next: string | null;
  previous: string | null;
  results: Article[];
};
