import { useCallback, useEffect, useRef, useState } from "react";
import pactoHtml from "@/content/pacto.html?raw";

const Pacto = () => {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(600);

  const measure = useCallback(() => {
    const doc = frameRef.current?.contentDocument;
    if (!doc) return;
    const next = Math.max(
      doc.body?.scrollHeight ?? 0,
      doc.documentElement?.scrollHeight ?? 0,
    );
    if (next > 0) setHeight(next);
  }, []);

  useEffect(() => {
    measure();
    const doc = frameRef.current?.contentDocument;
    const observer = doc?.body ? new ResizeObserver(measure) : null;
    if (observer && doc?.body) observer.observe(doc.body);
    window.addEventListener("resize", measure);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  return (
    <iframe
      ref={frameRef}
      title="Pacto"
      srcDoc={pactoHtml}
      onLoad={measure}
      className="block w-full border-0 bg-background"
      style={{ height }}
    />
  );
};

export default Pacto;
