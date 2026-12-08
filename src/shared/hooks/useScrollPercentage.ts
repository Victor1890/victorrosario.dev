import { useEffect, useState } from "react";
import { toScrollPercentage } from "@/shared/libs/scroll";

/* How far down the page the reader is, from 0 to 100. */
export default function useScrollPercentage() {
  const [percentage, setPercentage] = useState(0);

  useEffect(() => {
    const update = () => {
      const { documentElement: html, body } = document;
      setPercentage(
        toScrollPercentage(
          html.scrollTop || body.scrollTop,
          html.scrollHeight || body.scrollHeight,
          html.clientHeight,
        ),
      );
    };
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);

  return percentage;
}
