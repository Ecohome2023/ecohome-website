import { resolveShortCode } from "@/lib/planVisit";

// Short Care Plan links texted to members (/v/281-ff488d): send them to that visit's
// booking page. A code that matches no open or booked visit goes to the home page.
export async function GET(request: Request, ctx: RouteContext<"/v/[code]">) {
  const { code } = await ctx.params;
  const id = await resolveShortCode(code).catch(() => null);
  return Response.redirect(new URL(id ? `/plan/${id}` : "/", request.url), 307);
}
