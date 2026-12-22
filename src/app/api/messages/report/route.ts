import { report } from "@/server/messages/handlers";

export const POST = (request: Request) => report(request);
