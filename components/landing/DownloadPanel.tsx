"use client";

import Image from "next/image";
import { useRef } from "react";
import AppStoreBadge from "./AppStoreBadge";
import { downloadPanel, topBar } from "@/lib/content/landing";
import { URLS } from "@/lib/design-system";

/**
 * The Download pill and its panel. On a phone the pill is just the App Store
 * link. From 600px up it opens a native modal dialog: the browser traps
 * focus, closes on Escape and returns focus to the pill.
 */
export default function DownloadPanel() {
  const dialog = useRef<HTMLDialogElement>(null);
  const pill = useRef<HTMLAnchorElement>(null);

  return (
    <>
      <a
        ref={pill}
        className="lp-pill lp-label"
        href={URLS.appStore}
        aria-haspopup="dialog"
        onClick={(event) => {
          if (!window.matchMedia("(min-width: 600px)").matches) return;
          event.preventDefault();
          dialog.current?.showModal();
        }}
      >
        {topBar.download}
      </a>
      <dialog
        ref={dialog}
        className="lp-download"
        aria-labelledby="download-title"
        data-lenis-prevent
        onClose={() => pill.current?.focus()}
        onClick={(event) => {
          // A click on the dialog itself is a click outside its content.
          if (event.target === dialog.current) dialog.current?.close();
        }}
      >
        <div className="lp-download-body">
          <h2 id="download-title" className="lp-download-title">
            {downloadPanel.title}
          </h2>
          <div className="lp-qr">
            <Image
              src="/landing/qr-app-store.svg"
              alt={downloadPanel.qr}
              width={176}
              height={176}
              unoptimized
            />
          </div>
          <p className="lp-download-line">{downloadPanel.point}</p>
          <AppStoreBadge compact />
          <p className="lp-download-line lp-download-mac">{downloadPanel.mac}</p>
          <AppStoreBadge compact store="mac" />
        </div>
      </dialog>
    </>
  );
}
