import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTimes } from "react-icons/fa";

export interface SocialLink {
  icon: React.ComponentType;
  href: string;
  label: string;
}

export const socialLinks: SocialLink[] = [
  {
    icon: FaFacebookF,
    href: "https://facebook.com/ebike",
    label: "Facebook"
  },
  {
    icon: FaInstagram,
    href: "https://instagram.com/ebike",
    label: "Instagram"
  },
  {
    icon: FaLinkedinIn,
    href: "https://linkedin.com/company/ebike",
    label: "LinkedIn"
  },
  {
    icon: FaTimes,
    href: "https://twitter.com/ebike",
    label: "Twitter"
  }
];