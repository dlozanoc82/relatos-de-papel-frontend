import { Logo } from "../Logo";
import { SocialLinks } from "./SocialLinks";

export function FooterBrand() {
  return (
    <div className="footer-brand">
      <Logo />
      <SocialLinks />
    </div>
  );
}
