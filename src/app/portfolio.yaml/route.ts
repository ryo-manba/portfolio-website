import { yaml } from "../labs/render-me/portfolio";
export const dynamic = "force-static";
export function GET() {
  return new Response(yaml, {
    headers: { "Content-Type": "application/yaml; charset=utf-8", "Access-Control-Allow-Origin": "*" },
  });
}
