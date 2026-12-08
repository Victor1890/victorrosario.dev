import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function useWindowLocation() {
  const [currentURL, setCurrentURL] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    setCurrentURL(window.location.href);
  }, [pathname]);

  return { currentURL };
}
