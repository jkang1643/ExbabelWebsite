import Link from "next/link";

export default function LanguageClaim({ children }: { children: string }) {
  const claim = /(?:unlimited (?:simultaneous )?(?:supported )?(?:target )?languages(?: on every (?:church )?plan)?|no cap on supported target languages per live session|no limit on the number of languages offered)/i.exec(children);
  if (!claim) return children;
  const end = claim.index + claim[0].length;
  return <>{children.slice(0, claim.index)}<Link href="/unlimited-languages/" className="underline decoration-current underline-offset-4 hover:decoration-2">{claim[0]}</Link>{children.slice(end)}</>;
}
