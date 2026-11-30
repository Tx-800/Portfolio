import { MailIcon, MessageCircleIcon } from "lucide-react";
import { LinkedinIcon } from "@/components/ui/BrandIcons";
import { ButtonLink } from "@/components/ui/Button";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { Txt } from "@/components/ui/Txt";
import { contact, coreText } from "@/data/content";
import { cn } from "@/lib/utils";

/** Email us (primary + copy), then WhatsApp / LinkedIn when given. A missing email renders as a placeholder. */
export function ContactLinks({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      {contact.email ? (
        <>
          <ButtonLink href={`mailto:${contact.email}`} icon={<MailIcon />}>
            {coreText.links.email}
          </ButtonLink>
          <CopyEmailButton email={contact.email} />
        </>
      ) : (
        <Placeholder label="business email" />
      )}

      {contact.phone && (
        <ButtonLink href={`https://wa.me/${contact.phone.replace(/\D/g, "")}`} variant="secondary" icon={<MessageCircleIcon />}>
          {coreText.links.phone}
        </ButtonLink>
      )}

      {contact.linkedin && (
        <ButtonLink href={contact.linkedin} variant="secondary" icon={<LinkedinIcon />}>
          {coreText.links.linkedin}
        </ButtonLink>
      )}
    </div>
  );
}

function Placeholder({ label }: { label: string }) {
  return (
    <span className="inline-flex min-h-11 items-center rounded-full border border-dashed border-border-strong px-4 text-[0.9375rem]">
      <Txt>{`[placeholder: ${label}]`}</Txt>
    </span>
  );
}
