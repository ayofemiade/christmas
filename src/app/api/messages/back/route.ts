import { takeBack } from "@/server/messages/handlers";

export const POST = (request: Request) => takeBack(request);
