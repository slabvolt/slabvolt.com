type AcceptEntry = {
  type: string;
  q: number;
};

function parseAccept(header: string): AcceptEntry[] {
  return header
    .split(",")
    .map((part) => {
      const [rawType, ...params] = part.trim().split(";");
      const type = rawType.trim().toLowerCase();
      const qParam = params.find((param) => param.trim().toLowerCase().startsWith("q="));
      const q = qParam ? Number.parseFloat(qParam.trim().slice(2)) : 1;
      return { type, q: Number.isFinite(q) ? q : 0 };
    })
    .filter((entry) => entry.type.length > 0);
}

function qualityFor(entries: AcceptEntry[], type: string): number | undefined {
  const exact = entries.find((entry) => entry.type === type);
  if (exact) {
    return exact.q;
  }
  const [group] = type.split("/");
  const grouped = entries.find((entry) => entry.type === `${group}/*`);
  if (grouped) {
    return grouped.q;
  }
  const star = entries.find((entry) => entry.type === "*/*");
  return star?.q;
}

export function prefersMarkdown(acceptHeader: string | null): boolean {
  if (!acceptHeader) {
    return false;
  }

  const entries = parseAccept(acceptHeader);
  const markdown = entries.find(
    (entry) => entry.type === "text/markdown" || entry.type === "text/x-markdown",
  );

  if (!markdown || markdown.q <= 0) {
    return false;
  }

  const htmlQ = qualityFor(entries, "text/html");
  if (htmlQ === undefined) {
    return true;
  }

  return markdown.q >= htmlQ;
}
