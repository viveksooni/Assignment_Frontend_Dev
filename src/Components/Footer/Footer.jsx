
import FooterNewLetter from "./FooterNewLetter";
import FooterQuickLink from "./FooterQuickLink";
import FooterSocialMedia from "./FooterSocialMedia";

function Footer() {
  return (
    <div className="bg-gray-900 px-8 py-12 text-gray-500 font-normal text-sm flex gap-50 ">
      {/* QuickLinks */}
      <FooterQuickLink></FooterQuickLink>
      {/* NewsLetter */}
      <FooterNewLetter></FooterNewLetter>
      {/* SocialMedia */}
      <FooterSocialMedia></FooterSocialMedia>
    </div>
  );
}

export default Footer;
