import { tend } from "@/server/messages/handlers";

// Called by Vercel's daily cron (vercel.json). Never cached: it deletes what has ended.
export const dynamic = "force-dynamic";
export const GET = (request: Request) => tend(request);
