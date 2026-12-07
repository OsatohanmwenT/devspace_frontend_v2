import { forwardToBackend } from "~/lib/backend/forward-request";

type Context = { params: Promise<{ path: string[] }> };

async function handle(request: Request, { params }: Context) {
  return forwardToBackend(request, (await params).path);
}

export { handle as GET, handle as POST, handle as PUT };
