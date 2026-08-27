import { useEffect } from "react";

export default function useStructuredData(id, data) {
  useEffect(() => {
    if (!data) return undefined;

    const script = document.createElement("script");
    script.id = id;
    script.type = "application/ld+json";
    script.text = JSON.stringify(data);
    document.head.appendChild(script);

    return () => script.remove();
  }, [data, id]);
}
