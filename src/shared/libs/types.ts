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
};

export type PageMeta = Record<string, PageData>;

