import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { prefersMarkdown } from "@/lib/accept";
import {
  MARKDOWN_CONTENT_TYPE,
  markdownForPath,
  notFoundMarkdown,
} from "@/lib/markdown";

const MARKDOWN_HEADERS = {
  "Content-Type": MARKDOWN_CONTENT_TYPE,
  Vary: "Accept",
};

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const wantsMarkdown = prefersMarkdown(request.headers.get("accept"));

  if (!wantsMarkdown) {
    const response = NextResponse.next();
    response.headers.set("Vary", "Accept");
    return response;
  }

  const markdown = markdownForPath(pathname);
  if (markdown) {
    return new NextResponse(markdown, {
      status: 200,
      headers: MARKDOWN_HEADERS,
    });
  }

  return new NextResponse(notFoundMarkdown(pathname), {
    status: 404,
    headers: MARKDOWN_HEADERS,
  });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|brand/|.*\\..*).*)"],
};
