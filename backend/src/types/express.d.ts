// Minimal ambient declaration for 'express' to satisfy TypeScript in dev without @types/express.
// This is intentionally small; for full types install @types/express.

declare module 'express' {
  import * as http from 'http';

  type RequestHandler = (req: any, res: any, next?: any) => any;

  export type NextFunction = (err?: any) => void;

  export interface Request extends http.IncomingMessage {
    body?: any;
    params?: any;
    query?: any;
    user?: any;
  }

  export interface Response extends http.ServerResponse {
    status(code: number): this;
    json(body: any): this;
    send(body?: any): this;
  }

  export function Router(): any;

  export function json(): RequestHandler;
  export function urlencoded(options?: any): RequestHandler;

  const express: {
    (): any;
    Router: typeof Router;
    json: typeof json;
    urlencoded: typeof urlencoded;
  };

  export default express;
}
