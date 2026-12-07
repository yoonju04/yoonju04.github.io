import { useEffect, useRef } from "react";

export function FloatingVehicle() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let disposed = false;
    let release = () => {};

    import("three")
      .then(async (THREE) => {
        if (disposed) return;
        const { mountVehicle } = await import("./mountVehicle.ts");
        if (disposed) return;
        release = mountVehicle(THREE, el);
      })
      .catch(() => {});

    return () => {
      disposed = true;
      release();
    };
  }, []);

  return <div ref={host} className="vehicle-mount" aria-hidden="true" />;
}
