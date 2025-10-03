import { cn } from '@/lib/utils';
import type { ScorecardMetric } from '@/lib/types';
import { Badge } from '@/components/ui/badge';

interface ScorePillProps {
  score: ScorecardMetric['score'] | 'Very Good' | 'Good' | 'Average' | 'Bad' | 'Very Bad';
  children?: React.ReactNode;
}

export default function ScorePill({ score, children }: ScorePillProps) {
  const scoreClasses = {
    'Very Good': 'bg-green-200/60 hover:bg-green-200/90 dark:bg-green-900/50 text-green-800 dark:text-green-200 border-green-300/80 dark:border-green-800/80',
    'Good': 'bg-emerald-200/60 hover:bg-emerald-200/90 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-200 border-emerald-300/80 dark:border-emerald-800/80',
    'Average': 'bg-yellow-200/60 hover:bg-yellow-200/90 dark:bg-yellow-900/50 text-yellow-800 dark:text-yellow-200 border-yellow-300/80 dark:border-yellow-800/80',
    'Bad': 'bg-orange-200/60 hover:bg-orange-200/90 dark:bg-orange-900/50 text-orange-800 dark:text-orange-200 border-orange-300/80 dark:border-orange-800/80',
    'Very Bad': 'bg-red-200/60 hover:bg-red-200/90 dark:bg-red-900/50 text-red-800 dark:text-red-200 border-red-300/80 dark:border-red-800/80',
  };

  return (
    <Badge variant="outline" className={cn('min-w-[80px] justify-center', scoreClasses[score])}>
      {children || score}
    </Badge>
  );
}
