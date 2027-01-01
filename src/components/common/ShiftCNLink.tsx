import { ArrowUpRight } from 'lucide-react';
import { NewTabLink } from './NewTabLink';

export default function ShiftCNLink() {
  return (
    <NewTabLink
      href="https://shiftcn.vercel.app"
      className="inline-flex items-baseline gap-0.5 font-medium text-foreground underline decoration-muted-foreground/50 underline-offset-4 hover:decoration-current"
    >
      ShiftCN
      <ArrowUpRight className="self-center" size={15} aria-hidden="true" />
    </NewTabLink>
  );
}
