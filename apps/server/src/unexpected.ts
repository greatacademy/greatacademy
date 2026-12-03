import { ConnectError, type Interceptor } from "@connectrpc/connect";

/**
 * logUnexpected logs a call that failed for a reason the service did not mean, which Connect answers as an internal
 * error, so that the cause can be found: the procedure and the cause's message, never the request or a query's values.
 */
export const logUnexpected: Interceptor = (next) => async (req) => {
  try {
    return await next(req);
  } catch (e) {
    if (!(e instanceof ConnectError)) console.error(`${req.method.parent.typeName}/${req.method.name} failed:`, causeOf(e));
    throw e;
  }
};

/** causeOf is the innermost message of an error, without the values a failed query carries. */
export function causeOf(e: unknown): string {
  let inner = e;
  while (inner instanceof Error && inner.cause instanceof Error) inner = inner.cause;
  const message = inner instanceof Error ? inner.message : String(inner);
  return (
    message
      .split(/\n?params:/)[0]
      ?.split("\n")[0]
      ?.slice(0, 300) ?? ""
  );
}
