import { Badge } from '@/components/ui/badge';

interface Props {
  confidence?: 'high' | 'medium' | 'low';
}

export function GeminiConfidenceBadge({ confidence }: Props) {
  if (!confidence) return null;

  const variant = confidence === 'high' ? 'success' : confidence === 'medium' ? 'warning' : 'secondary';
  return <Badge variant={variant}>AI confidence: {confidence}</Badge>;
}
