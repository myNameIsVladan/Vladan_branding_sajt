/** Strukturisani podaci (schema.org) za pretraživače. Samo ono što piše i na samom sajtu. */
export function JsonLd({ data }: { data: object }) {
  // „<“ se kodira, da sadržaj ne može da zatvori <script>
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
