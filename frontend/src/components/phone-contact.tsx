import { ButtonLink } from "@/components/buttons";

interface PhoneContactProps {
  className?: string;
}

export function PhoneContact({ className = "" }: PhoneContactProps) {
  return (
    <ButtonLink
      href="tel:+56934877254"
      variant="primary"
      className={className}
    >
      <span aria-hidden="true">TEL</span>
      <span>+56 9 3487 7254</span>
    </ButtonLink>
  );
}
