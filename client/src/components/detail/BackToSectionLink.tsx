import { ArrowLeft } from "lucide-react";

type BackToSectionLinkProps = {
  href: string;
  label: string;
  className?: string;
};

export function BackToSectionLink({ href, label, className }: BackToSectionLinkProps) {
  return (
    <a href={href} className={className}>
      <ArrowLeft className="w-4 h-4" />
      <span className="text-sm uppercase tracking-wider">{label}</span>
    </a>
  );
}
