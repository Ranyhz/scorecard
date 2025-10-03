import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PageHeaderProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  icon?: LucideIcon;
  className?: string;
  children?: React.ReactNode;
}

export default function PageHeader({ title, subtitle, icon: Icon, className, children }: PageHeaderProps) {
  return (
    <div className={cn("px-4 pt-6 sm:px-6", className)}>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          {Icon && <Icon className="w-8 h-8 text-primary" />}
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">{title}</h1>
        </div>
        {children && <div className="mt-4 sm:mt-0">{children}</div>}
      </div>
      {subtitle && <div className="mt-2 text-muted-foreground max-w-2xl">{subtitle}</div>}
    </div>
  );
}
