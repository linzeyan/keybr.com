import { mdiClose } from "@mdi/js";
import { type ReactNode } from "react";
import { useIntl } from "react-intl";
import { IconButton } from "../button/index.ts";
import { Icon } from "../icon/index.ts";
import { useToast } from "./context.tsx";

export function CloseButton(): ReactNode {
  const { formatMessage } = useIntl();
  const toast = useToast();
  return (
    <IconButton
      icon={<Icon shape={mdiClose} />}
      title={formatMessage({ id: "t_Close", defaultMessage: "Close" })}
      onClick={() => {
        toast.close();
      }}
    />
  );
}
