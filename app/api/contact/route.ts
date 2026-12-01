import { handleContact } from "@/lib/contact";

export const runtime = "nodejs";
export const maxDuration = 20;

export async function POST(request: Request) {
  return handleContact(request);
}
