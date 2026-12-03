import { ShieldCheck, ShieldAlert, AlertTriangle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { VerificationStatus } from '@/types';

interface Props {
  status: VerificationStatus;
  showIcon?: boolean;
}

export function VerificationBadge({ status, showIcon = true }: Props) {
  if (status === 'VERIFIED') {
    return (
      <Badge variant="success" className="gap-1">
        {showIcon && <ShieldCheck className="h-3 w-3" />}
        Verified
      </Badge>
    );
  }
  if (status === 'DEMO') {
    return (
      <Badge variant="demo" className="gap-1">
        {showIcon && <AlertTriangle className="h-3 w-3" />}
        Demo Data
      </Badge>
    );
  }
  return (
    <Badge variant="warning" className="gap-1">
      {showIcon && <ShieldAlert className="h-3 w-3" />}
      Unverified
    </Badge>
  );
}
