import { create } from "@/server/messages/handlers";

export const POST = (request: Request) => create(request);
