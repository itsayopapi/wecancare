import { Icon } from "./Icon";
import { btn } from "../data";

export function LinkButton({
  to,
  children,
  outline = false,
}: {
  to: string;
  children: React.ReactNode;
  outline?: boolean;
}) {
  return (
    <a
      href={`#/${to}`}
      className={`${btn} ${outline ? "!border !border-[#385243] !bg-transparent !text-[#274c3c] hover:!bg-[#e9ede4]" : ""}`}
    >
      {children}
      <Icon name="arrow" className="h-4 w-4" />
    </a>
  );
}
