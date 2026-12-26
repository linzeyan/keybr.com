import {
  type AnyUser,
  Avatar,
  type PageInfo,
  Pages,
  usePageData,
} from "@keybr/pages-shared";
import { Icon } from "@keybr/widget";
import { clsx } from "clsx";
import { useIntl } from "react-intl";
import { NavLink } from "react-router";
import { LocaleSwitcher } from "./LocaleSwitcher.tsx";
import * as styles from "./NavMenu.module.less";
import { SubMenu } from "./SubMenu.tsx";
import { ThemeSwitcher } from "./themes/ThemeSwitcher.tsx";

export function NavMenu({ currentPath }: { readonly currentPath: string }) {
  const { publicUser, staticSite } = usePageData();
  return (
    <div className={styles.root}>
      {!staticSite && (
        <div className={styles.group}>
          <AccountLink user={publicUser} />
        </div>
      )}

      <div className={styles.group}>
        <MenuItemLink page={Pages.practice} />
        <MenuItemLink page={Pages.typingTest} />
        <MenuItemLink page={Pages.profile} />
        <MenuItemLink page={Pages.layouts} />
        <MenuItemLink page={Pages.help} />
      </div>

      <div className={styles.group}>
        <ThemeSwitcher />
        <LocaleSwitcher currentPath={currentPath} />
      </div>

      <div className={styles.group}>
        <SubMenu />
      </div>
    </div>
  );
}

function AccountLink({ user }: { readonly user: AnyUser }) {
  const { formatMessage } = useIntl();
  return (
    <NavLink
      className={({ isActive }) =>
        clsx(styles.accountLink, isActive && styles.isActive)
      }
      to={Pages.account.path}
    >
      <Avatar user={user.id != null ? user : null} size="large" />
      <span className={styles.userName}>
        {user.id != null
          ? user.name
          : formatMessage({
              id: "t_Sing_In",
              defaultMessage: "Sign-In",
            })}
      </span>
    </NavLink>
  );
}

function MenuItemLink({
  page: {
    path,
    link: { label, title, icon },
  },
}: {
  readonly page: PageInfo;
}) {
  const { formatMessage } = useIntl();
  return (
    <NavLink
      className={({ isActive }) =>
        clsx(styles.link, isActive && styles.isActive)
      }
      to={path}
      title={title && formatMessage(title)}
    >
      <Icon className={styles.icon} shape={icon ?? ""} />
      <span className={styles.label}>{formatMessage(label)}</span>
    </NavLink>
  );
}
