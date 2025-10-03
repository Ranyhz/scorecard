import Link from 'next/link';
import Image from 'next/image';
import { companies } from '@/data/company-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import ScorePill from './ScorePill';

export default function ScorecardsList() {
  return (
    <div className="space-y-4">
      {companies.sort((a,b) => b.scorecardData.overallScore - a.scorecardData.overallScore).map(company => {
        const logo = PlaceHolderImages.find(img => img.id === company.logoId);
        const score = company.scorecardData.overallScore;
        
        let scorePillType: React.ComponentProps<typeof ScorePill>['score'] = 'Average';
        if (score >= 4.5) scorePillType = 'Very Good';
        else if (score >= 4.0) scorePillType = 'Good';
        else if (score < 3.0) scorePillType = 'Bad';


        return (
          <Link href={`/analysis/scorecard/${company.id}`} key={company.id} className="group block">
            <div className={cn(
              "rounded-2xl p-4 flex items-center justify-between transition-all duration-200",
              "shadow-neu dark:shadow-neu-dark",
              "group-hover:shadow-neu-pressed group-hover:dark:shadow-neu-dark-pressed"
            )}>
              <div className="flex items-center gap-4">
                {logo && (
                  <div className="w-12 h-12 rounded-full flex items-center justify-center bg-background shadow-neu-inset dark:shadow-neu-dark-inset p-1">
                    <Image
                      src={logo.imageUrl}
                      alt={`${company.companyName} logo`}
                      width={40}
                      height={40}
                      className="rounded-full"
                      data-ai-hint={logo.imageHint}
                    />
                  </div>
                )}
                <div>
                  <h3 className="font-semibold text-foreground">{company.companyName}</h3>
                  <p className="text-sm text-muted-foreground">{company.ticker}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                 <ScorePill score={scorePillType} >
                   {score.toFixed(2)}
                 </ScorePill>
                <ChevronRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
