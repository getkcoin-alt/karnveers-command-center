import { createFileRoute } from "@tanstack/react-router";
import resumeAsset from "@/assets/resume.pdf.asset.json";

/**
 * Serves the resume PDF from our own origin with `Content-Disposition: inline`
 * so browsers render it in an <object>/<iframe> instead of blocking the frame.
 */
export const Route = createFileRoute("/resume.pdf")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const reqUrl = new URL(request.url);
        const assetUrl = new URL(resumeAsset.url, reqUrl.origin).toString();
        const download = reqUrl.searchParams.get("download") === "1";

        try {
          const upstream = await fetch(assetUrl);
          if (!upstream.ok) throw new Error(`upstream ${upstream.status}`);

          return new Response(upstream.body, {
            status: 200,
            headers: {
              "content-type": "application/pdf",
              "content-disposition": `${download ? "attachment" : "inline"}; filename="Karnveer-Singh-Resume.pdf"`,
              "cache-control": "public, max-age=3600",
            },
          });
        } catch {
          // Some edge runtimes disallow same-origin subrequests; fall back to
          // redirecting straight to the CDN asset instead of throwing a 500.
          return Response.redirect(assetUrl, 302);
        }
      },

    },
  },
});
