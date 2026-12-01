import type { IncomingMessage, ServerResponse } from "node:http";
import { contactNode } from "../server/contact-node";
import { readContactEnvironment } from "../server/contact";

export default async function handler(req: IncomingMessage & { body?: unknown }, res: ServerResponse) {
  await contactNode(req, res, readContactEnvironment(process.env));
}
