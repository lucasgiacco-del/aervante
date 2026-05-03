import Link from "next/link";
import type { ComponentProps } from "react";

type HashLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  /** Section id without # (e.g. "services"). */
  section: string;
};

/** Same-page section jump using the App Router (`/#section`). */
export function HashLink({ section, ...props }: HashLinkProps) {
  return <Link href={`/#${section}`} scroll {...props} />;
}
