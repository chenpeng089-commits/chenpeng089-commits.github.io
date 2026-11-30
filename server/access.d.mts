import type { IncomingMessage, ServerResponse } from 'node:http';
export function createAccessMiddleware(): (req: IncomingMessage, res: ServerResponse, next: () => void) => void;
