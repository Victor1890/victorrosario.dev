import { IconType } from "react-icons/lib";

export type SocialPlatform = {
  title: string;
  Icon: IconType;
  url: string;
};

export type PageData = {
  title: string;
  description: string;
  image: string;
  keywords: string;
  /* Set for dated entries: YYYY-MM-DD. */
  published?: string;
};

export type PageMeta = Record<string, PageData>;

