import { type Db, schema } from "@ga/db";
import { and, inArray, sql } from "drizzle-orm";
// mailchecker is CommonJS whose exports Node cannot name, so it comes as one default; the bundle carries it.
import mailchecker from "mailchecker";

/** GMAIL_DOMAINS are the domains of Gmail's mailboxes, which deliver to the same inbox. */
const GMAIL_DOMAINS = ["gmail.com", "googlemail.com"];

/** domainOf is the part of an address after its last @, lowercase. */
const domainOf = (email: string) => email.slice(email.lastIndexOf("@") + 1).toLowerCase();

/**
 * isDisposable tells whether an address belongs to a throwaway mailbox service, on mailchecker's list of domains, a
 * subdomain of one included.
 */
export function isDisposable(email: string): boolean {
  const list = mailchecker.blacklist();
  const parts = domainOf(email).split(".");
  return parts.some((_, i) => i < parts.length - 1 && list.has(parts.slice(i).join(".")));
}

/**
 * gmailKey is the mailbox a Gmail address delivers to: Gmail ignores dots and anything after a + in the name, and
 * googlemail.com is gmail.com. It is null for any other domain, whose rules are its own.
 */
export function gmailKey(email: string): string | null {
  if (!GMAIL_DOMAINS.includes(domainOf(email))) return null;
  const name = email.slice(0, email.lastIndexOf("@")).toLowerCase();
  return `${name.split("+")[0]!.replaceAll(".", "")}@gmail.com`;
}

/**
 * gmailTwin is the address of an account already on the Gmail mailbox that email delivers to, or null: the address
 * itself when it is stored as given, another spelling of the same mailbox otherwise.
 */
export async function gmailTwin(db: Db, email: string): Promise<string | null> {
  const key = gmailKey(email);
  if (!key) return null;
  const { user } = schema;
  const rows = await db
    .select({ email: user.email })
    .from(user)
    .where(
      and(
        inArray(sql`lower(split_part(${user.email}, '@', 2))`, GMAIL_DOMAINS),
        sql`replace(split_part(split_part(lower(${user.email}), '@', 1), '+', 1), '.', '') || '@gmail.com' = ${key}`,
      ),
    )
    .limit(2);
  return rows.find((r) => r.email === email.toLowerCase())?.email ?? rows[0]?.email ?? null;
}
