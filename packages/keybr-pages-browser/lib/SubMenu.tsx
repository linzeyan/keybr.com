import { usePageData } from "@keybr/pages-shared";
import { Icon, Link as StaticLink } from "@keybr/widget";
import { mdiGithub, mdiHeartOutline } from "@mdi/js";
import { useIntl } from "react-intl";
import * as styles from "./SubMenu.module.less";

export function SubMenu() {
  return (
    <>
      <GithubLink />
      <SponsorLink />
    </>
  );
}

function GithubLink() {
  const { formatMessage } = useIntl();
  return (
    <StaticLink
      className={styles.link}
      href="https://github.com/linzeyan/keybr.com"
      target="github"
      title={formatMessage({
        id: "footer.githubLink.description",
        defaultMessage: "The source code of keybr.com is available on GitHub.",
      })}
    >
      <Icon className={styles.icon} shape={mdiGithub} />
      <span>GitHub</span>
    </StaticLink>
  );
}

function SponsorLink() {
  const { formatMessage } = useIntl();
  const { locale } = usePageData();
  return (
    <StaticLink
      className={styles.link}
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
      <Icon className={styles.icon} shape={mdiHeartOutline} />
      <span>
        {formatMessage({
          id: "footer.sponsorLink.name",
          defaultMessage: "Sponsor",
        })}
      </span>
    </StaticLink>
  );
}
