"use client";

// Client boundary for the article page: the server page passes plain article
// data, NewsDetail renders it (its share buttons need the browser).
export { NewsDetail as NewsDetailClient } from "@/components/news-detail";
