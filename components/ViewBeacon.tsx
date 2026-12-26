
"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { sendView } from "../lib/send-view";

export default function ViewBeacon() {
  const pathname = usePathname();

  useEffect(() => {
    // YOUR TURN start send-when-visible
    let lastSentPath: string | null = null;

    function sendIfVisible() {
      if (
        document.visibilityState === "visible" &&
        lastSentPath !== pathname
      ) {
        lastSentPath = pathname;
        sendView(pathname);
      }
    }

    sendIfVisible();

    document.addEventListener("visibilitychange", sendIfVisible);

    return () => {
      document.removeEventListener("visibilitychange", sendIfVisible);
    };
    // YOUR TURN end send-when-visible
  }, [pathname]);

  return null;
}
 