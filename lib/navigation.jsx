"use client";

import NextLink from "next/link";
import { usePathname as useNextPathname, useRouter as useNextRouter, useSearchParams as useNextSearchParams, useParams as useNextParams } from "next/navigation";
import { useEffect } from "react";

export function Link({ to, href, state, ...props }) {
  return <NextLink href={href ?? to} {...props} />;
}

export function useNavigate() {
  const router = useNextRouter();
  return (destination, options = {}) => {
    if (typeof destination === "number") {
      router.back();
      return;
    }
    let href = destination;
    if (options.state?.from) {
      href = `${destination}${destination.includes("?") ? "&" : "?"}from=${encodeURIComponent(options.state.from)}`;
    }
    if (options.replace) router.replace(href);
    else router.push(href);
  };
}

export function useLocation() {
  const pathname = useNextPathname();
  const searchParams = useNextSearchParams();
  return { pathname, state: { from: searchParams.get("from") } };
}

export function usePathname() {
  return useNextPathname();
}

export function useParams() {
  return useNextParams();
}

export function useSearchParams() {
  return [useNextSearchParams()];
}

export function Navigate({ to, href, replace = false, state }) {
  const router = useNextRouter();
  const destination = to ?? href;
  useEffect(() => {
    let target = destination;
    if (state?.from) target = `${destination}?from=${encodeURIComponent(state.from)}`;
    if (replace) router.replace(target);
    else router.push(target);
  }, [destination, replace, state?.from, router]);
  return null;
}
