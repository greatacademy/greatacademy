import { type Db, schema } from "@ga/db";
import { RateLimiterDrizzle, RateLimiterRes } from "rate-limiter-flexible";

/** RPC_REQUESTS is how many requests to the Connect services one learner, or one address before signing in, may make in RPC_WINDOW_SECONDS. */
export const RPC_REQUESTS = 300;

/** RPC_WINDOW_SECONDS is the window RPC_REQUESTS are counted in. */
export const RPC_WINDOW_SECONDS = 60;

/**
 * rpcLimitKey is what a request to the Connect services is counted under: the learner signed in, else the address
 * Cloudflare's edge saw. A request with neither, which reaches only a server outside Cloudflare such as development,
 * is not counted.
 */
export function rpcLimitKey(userId: string | undefined, headers: Headers): string | undefined {
  if (userId) return `user:${userId}`;
  const address = headers.get("cf-connecting-ip");
  return address ? `ip:${address}` : undefined;
}

/** RpcLimit answers a request to the Connect services a key may not make now, or undefined when it may. */
export type RpcLimit = (key: string) => Promise<Response | undefined>;

/**
 * rpcLimit counts the requests of each key in the database's request_limit table with rate-limiter-flexible, so every
 * pod of the API server counts the same requests, and refuses the ones beyond RPC_REQUESTS in a window with 429
 * resource_exhausted, as Connect answers, and Retry-After in seconds. The library deletes ended counts itself.
 */
export function rpcLimit(db: Db): RpcLimit {
  const limiter = new RateLimiterDrizzle({
    storeClient: db,
    schema: schema.requestLimit,
    keyPrefix: "rpc",
    points: RPC_REQUESTS,
    duration: RPC_WINDOW_SECONDS,
  });
  return async (key) => {
    try {
      await limiter.consume(key);
      return undefined;
    } catch (e) {
      // A failure of the database is not a refusal: it fails the request as any other would.
      if (!(e instanceof RateLimiterRes)) throw e;
      return Response.json(
        { code: "resource_exhausted", message: "too many requests; wait a moment" },
        { status: 429, headers: { "retry-after": String(Math.max(1, Math.ceil(e.msBeforeNext / 1000))) } },
      );
    }
  };
}
