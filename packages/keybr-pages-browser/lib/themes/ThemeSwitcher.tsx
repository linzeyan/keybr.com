import { COLORS, FONTS, type ThemeList, useTheme } from "@keybr/themes";
import {
  Dialog,
  ensureVisible,
  type Focusable,
  Icon,
  IconButton,
  Popover,
  useHotkeysHandler,
  useOnClickOutside,
} from "@keybr/widget";
import {
  mdiArrowCollapseAll,
  mdiArrowExpandAll,
  mdiFormatFont,
  mdiThemeLightDark,
} from "@mdi/js";
import { clsx } from "clsx";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { useIntl } from "react-intl";
import * as styles from "./ThemeSwitcher.module.less";

const LazyThemeDesigner = lazy(() => import("./LazyThemeDesigner.tsx"));

export function ThemeSwitcher() {
  const { formatMessage } = useIntl();
  const { color, font, switchColor, switchFont } = useTheme();
  const [open, setOpen] = useState(null as "color" | "font" | null);
  const [design, setDesign] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const colorButton = useRef<Focusable>(null);
  const fontButton = useRef<Focusable>(null);
  const handleClose = (event?: Event) => {
    // The buttons toggle their menus on their own.
    if (!root.current?.contains((event?.target ?? null) as Node | null)) {
      setOpen(null);
    }
  };
  return (
    <div ref={root} className={styles.root}>
      {design && (
        <Dialog
          onClose={() => {
            setDesign(false);
          }}
        >
          <Suspense>
            <LazyThemeDesigner />
          </Suspense>
        </Dialog>
      )}
      <Popover
        open={open === "color"}
        anchor={
          <IconButton
            ref={colorButton}
            icon={<Icon className={styles.icon} shape={mdiThemeLightDark} />}
            title={formatMessage({
              id: "t_Color_theme",
              defaultMessage: "Color theme",
            })}
            onClick={() => {
              setOpen(open === "color" ? null : "color");
            }}
          />
        }
        position="inline-start"
        offset={10}
      >
        <Menu
          themes={COLORS}
          selectedId={color}
          onSelect={(id) => {
            setOpen(null);
            colorButton.current?.focus();
            switchColor(id);
            if (id === "custom") {
              setDesign(true);
            }
          }}
          onCancel={() => {
            setOpen(null);
            colorButton.current?.focus();
          }}
          onClickOutside={handleClose}
        />
      </Popover>
      <Popover
        open={open === "font"}
        anchor={
          <IconButton
            ref={fontButton}
            icon={<Icon className={styles.icon} shape={mdiFormatFont} />}
            title={formatMessage({
              id: "t_Interface_font",
              defaultMessage: "Interface font",
            })}
            onClick={() => {
              setOpen(open === "font" ? null : "font");
            }}
          />
        }
        position="inline-start"
        offset={10}
      >
        <Menu
          themes={FONTS}
          selectedId={font}
          onSelect={(id) => {
            setOpen(null);
            fontButton.current?.focus();
            switchFont(id);
          }}
          onCancel={() => {
            setOpen(null);
            fontButton.current?.focus();
          }}
          onClickOutside={handleClose}
        />
      </Popover>
      <FullscreenButton />
    </div>
  );
}

function FullscreenButton() {
  const { formatMessage } = useIntl();
  const { fullscreenState, toggleFullscreen } = useTheme();
  if (fullscreenState == null) {
    return null;
  }
  return (
    <IconButton
      icon={
        <Icon
          className={styles.icon}
          shape={fullscreenState ? mdiArrowCollapseAll : mdiArrowExpandAll}
        />
      }
      title={
        fullscreenState
          ? formatMessage({
              id: "t_theme_Exit_fullscreen_",
              defaultMessage: "Exit full-screen mode.",
            })
          : formatMessage({
              id: "t_theme_Enter_fullscreen_",
              defaultMessage: "Enter full-screen mode.",
            })
      }
      onClick={() => {
        toggleFullscreen();
      }}
    />
  );
}

function Menu({
  themes,
  selectedId,
  onSelect,
  onCancel,
  onClickOutside,
}: {
  readonly themes: ThemeList;
  readonly selectedId: string;
  readonly onSelect: (id: string) => void;
  readonly onCancel: () => void;
  readonly onClickOutside: (event: Event) => void;
}) {
  const { formatMessage } = useIntl();
  const list = useRef<HTMLUListElement>(null);
  const item = useRef<HTMLLIElement>(null);
  const options = [...themes];
  const [activeId, setActiveId] = useState(themes.find(selectedId).id);
  const activeIndex = options.findIndex(({ id }) => id === activeId);
  const activate = (index: number) => {
    setActiveId(options[(index + options.length) % options.length].id);
  };
  useEffect(() => {
    ensureVisible(list.current, item.current);
    item.current?.focus({ preventScroll: true });
  }, [activeId]);
  useOnClickOutside(list, onClickOutside);
  const handleKeyDown = useHotkeysHandler({
    ["Escape"]: onCancel,
    ["Tab"]: onCancel,
    ["Enter"]: () => onSelect(activeId),
    ["Space"]: () => onSelect(activeId),
    ["Home"]: () => activate(0),
    ["ArrowUp"]: () => activate(activeIndex - 1),
    ["ArrowDown"]: () => activate(activeIndex + 1),
    ["End"]: () => activate(options.length - 1),
  });
  return (
    <ul
      ref={list}
      role="menu"
      className={styles.menu}
      onKeyDown={handleKeyDown}
    >
      {options.map(({ id, name }) => (
        <li
          key={id}
          ref={id === activeId ? item : null}
          role="menuitemradio"
          aria-checked={id === selectedId}
          tabIndex={-1}
          className={clsx(
            styles.item,
            id === selectedId && styles.item_selected,
          )}
          onClick={() => {
            onSelect(id);
          }}
        >
          {typeof name === "string" ? name : formatMessage(name)}
        </li>
      ))}
    </ul>
  );
}
