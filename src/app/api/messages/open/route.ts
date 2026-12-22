import { open } from "@/server/messages/handlers";

export const POST = (request: Request) => open(request);
