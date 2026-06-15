import { DesignSwitcher } from "@/components/designs/design-switcher";

export default function DesignsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <DesignSwitcher />
    </>
  );
}
