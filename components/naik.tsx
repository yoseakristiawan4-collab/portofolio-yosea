"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

export default function Naik({
  children,
  jeda = 0,
  className = "",
}: {
  children: ReactNode;
  jeda?: number;
  className?: string;
}) {
  const acuan = useRef<HTMLDivElement | null>(null);
  const [kelihatan, setKelihatan] = useState(false);

  useEffect(() => {
    const el = acuan.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setKelihatan(true);
      return;
    }
    const pengamat = new IntersectionObserver(
      (masukan) => {
        if (masukan.some((m) => m.isIntersecting)) {
          setKelihatan(true);
          pengamat.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.01 },
    );
    pengamat.observe(el);
    return () => pengamat.disconnect();
  }, []);

  return (
    <div
      ref={acuan}
      className={`naik ${className}`}
      data-kelihatan={kelihatan ? "true" : "false"}
      style={{ "--jeda": `${jeda}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}
