"use client";

import type { ReactNode } from "react";

const AM_LABS_URL = "https://am-labs-xi.vercel.app";

export function AmLabsCreditProvider({ children }: { show?: boolean; children: ReactNode }) {
  return children;
}

type Placement = "branch" | "ticket" | "page";

/** Discreet studio credit on the landing page and the order sheet. */
export function AmLabsCredit({ placement }: { placement: Placement }) {
  return (
    <a
      className={`am-labs-credit am-labs-credit--${placement}`}
      href={AM_LABS_URL}
      target="_blank"
      rel="noopener noreferrer"
    >
      AM Labs
    </a>
  );
}
