"use client";

import { usePathname } from "next/navigation";
import ParticleSphere from "./ParticleSphere";
import { useEffect, useState } from "react";

export default function SceneRouter() {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <>
      {pathname === "/" && <ParticleSphere />}
      {/* We will add other scenes here based on the route later */}
    </>
  );
}
