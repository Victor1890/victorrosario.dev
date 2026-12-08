import { SocialPlatform } from "@/shared/libs/types";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { HiMail } from "react-icons/hi";
import siteConfig, { SocialIconKey } from "./siteConfig";

const iconMap: Record<SocialIconKey, SocialPlatform["Icon"]> = {
  linkedin: BsLinkedin,
  github: BsGithub,
  mail: HiMail,
};

const socialMedia: SocialPlatform[] = siteConfig.socialLinks.map(
  (socialLink) => ({
    title: socialLink.title,
    Icon: iconMap[socialLink.icon],
    url: socialLink.url,
  }),
);

export default socialMedia;
