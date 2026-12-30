"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { serviceImages } from "@/content/assets";
import type { Service } from "@/content/catalog";
import { servicePath } from "@/lib/paths";
import { Arrow } from "@/components/ui/Arrow";

export function ServiceGroup({ title, items, offset }: { title: string; items: Service[]; offset: number }) {
  const [active, setActive] = useState(items[0].title);
  return <section className="grid gap-7 border-t border-line py-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,6fr)] lg:gap-16">
    <div>
      <h2 className="eyebrow text-clay mb-5">{title}</h2>
      <div className="relative hidden aspect-[1.3] overflow-hidden bg-stone-100 lg:block">
        {items.map(item => <Image fill key={item.title} {...serviceImages[item.title]} sizes="36vw"
          className={"object-cover transition-opacity duration-300 " + (item.title === active ? "opacity-100" : "opacity-0")}
          aria-hidden={item.title !== active} />)}
      </div>
    </div>
    <div>{items.map((item, i) => <Link href={servicePath(item.title)} key={item.title}
      onPointerEnter={() => setActive(item.title)} onFocus={() => setActive(item.title)}
      className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-baseline gap-3 border-b border-line py-6 first:pt-0 last:border-0">
      <span className="text-xs text-clay">{String(offset + i + 1).padStart(2, "0")}</span>
      <div><h3 className="subhead transition-colors group-hover:text-clay">{item.title}</h3>
        <p className="mt-3 max-w-[55ch] leading-relaxed">{item.text}</p>
        <Image {...serviceImages[item.title]} width={640} height={320} sizes="80vw" className="mt-5 aspect-[2] w-full object-cover lg:hidden" />
      </div>
      <Arrow className="size-5 -rotate-45 transition-transform group-hover:rotate-0" />
    </Link>)}</div>
  </section>;
}
