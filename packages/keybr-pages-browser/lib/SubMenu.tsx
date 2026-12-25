import { usePageData } from "@keybr/pages-shared";
import { Link as StaticLink } from "@keybr/widget";
import { useIntl } from "react-intl";
import * as styles from "./SubMenu.module.less";

export function SubMenu() {
  return (
    <div className={styles.root}>
      <GithubLink />
      <SponsorLink />
    </div>
  );
}

function GithubLink() {
  const { formatMessage } = useIntl();
  return (
    <StaticLink
      href="https://github.com/linzeyan/keybr.com"
      target="github"
      title={formatMessage({
        id: "footer.githubLink.description",
        defaultMessage: "The source code of keybr.com is available on Github.",
      })}
    >
      Github
    </StaticLink>
  );
}

function SponsorLink() {
  const { formatMessage } = useIntl();
  const { locale } = usePageData();
  return (
    <StaticLink
      href={
        locale === "zh-tw"
          ? "https://linzeyan.github.io/zh-tw/support/"
          : "https://linzeyan.github.io/support/"
      }
      target="sponsor"
      title={formatMessage({
        id: "footer.sponsorLink.description",
        defaultMessage: "Donations are voluntary and don’t unlock anything.",
      })}
    >
      {formatMessage({
        id: "footer.sponsorLink.name",
        defaultMessage: "Sponsor",
      })}
    </StaticLink>
  );
}
