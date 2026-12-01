/**
 * Renders a JSON-LD <script>. `<` is escaped so text coming from the news
 * backend (titles, excerpts) can never close the script tag early.
 */
export function StructuredData({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
