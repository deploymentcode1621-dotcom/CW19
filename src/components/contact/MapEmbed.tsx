"use client";
import { useState } from "react";
import Icon from "@/components/ui/Icon";
import { mapsEmbed } from "@/lib/site";
import type { Content } from "@/lib/content";

export default function MapEmbed({ map }: { map: Content["contact"]["map"] }) {
  const [show, setShow] = useState(false);
  return (
    <div className="grid h-96 place-items-center overflow-hidden rounded-3xl border border-line bg-mint">
      {show ? (
        <iframe title={map.title} src={mapsEmbed} className="h-full w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      ) : (
        <div className="p-6 text-center">
          <Icon name="pin" className="mx-auto size-10 text-brand" />
          <button type="button" onClick={() => setShow(true)} className="btn-primary mt-4">{map.load}</button>
          <p className="mt-3 text-sm text-muted">{map.note}</p>
        </div>
      )}
    </div>
  );
}
