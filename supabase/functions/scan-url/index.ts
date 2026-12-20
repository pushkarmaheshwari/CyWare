
import "@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "@supabase/server";

console.log("CyWare URL Threat Scanner is running.");

export default {
  fetch: withSupabase(
    { auth: ["publishable", "secret"] },
    async (req) => {
      // Accept POST requests only
      if (req.method !== "POST") {
        return Response.json(
          { error: "Only POST requests are allowed." },
          { status: 405 }
        );
      }

      try {
        // Read URL from frontend
        const { url } = await req.json();

        if (typeof url !== "string" || !url.trim()) {
          return Response.json(
            { error: "Please provide a valid URL." },
            { status: 400 }
          );
        }

        // Validate URL format
        let parsedUrl: URL;

        try {
          parsedUrl = new URL(url.trim());
        } catch {
          return Response.json(
            { error: "Invalid URL format." },
            { status: 400 }
          );
        }

        if (
          !["http:", "https:"].includes(parsedUrl.protocol) ||
          parsedUrl.username ||
          parsedUrl.password ||
          parsedUrl.hostname === "localhost" ||
          !parsedUrl.hostname.includes(".")
        ) {
          return Response.json(
            { error: "Please provide a valid public HTTP or HTTPS URL." },
            { status: 400 }
          );
        }

        // Retrieve Google API key securely
        const apiKey = Deno.env.get("GOOGLE_SAFE_BROWSING_API_KEY");

        if (!apiKey) {
          throw new Error("Google Safe Browsing configuration is missing.");
        }

        // Prepare Google Safe Browsing request
        const googleUrl = new URL(
          "https://safebrowsing.googleapis.com/v5/urls:search"
        );

        googleUrl.searchParams.set("key", apiKey);
        googleUrl.searchParams.set("alt", "json");
        googleUrl.searchParams.append("urls", parsedUrl.href);

        // Check URL against Google's threat database
        const googleResponse = await fetch(googleUrl.toString());

        if (!googleResponse.ok) {
          console.error(
            "Google Safe Browsing error:",
            googleResponse.status
          );

          return Response.json(
            { error: "Threat intelligence service is unavailable." },
            { status: 502 }
          );
        }

        const result = await googleResponse.json();

        const threats = result.threats ?? [];

        if (threats.length > 0) {
          return Response.json({
            status: "malicious",
            message: "Google Safe Browsing identified a known threat.",
            threatTypes: threats.flatMap(
              (threat: { threatTypes?: string[] }) =>
                threat.threatTypes ?? []
            ),
            checkedBy: "Google Safe Browsing"
          });
        }

        return Response.json({
          status: "no_known_threat",
          message: "No known threats were found in Google's database.",
          threatTypes: [],
          checkedBy: "Google Safe Browsing"
        });

      } catch (error) {
        console.error("URL scanner error:", error);

        return Response.json(
          { error: "An internal error occurred while scanning the URL." },
          { status: 500 }
        );
      }
    }
  ),
};
