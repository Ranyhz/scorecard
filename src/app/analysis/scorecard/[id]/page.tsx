import { notFound } from 'next/navigation';
import Link from 'next/link';
import { companies, getCompanyById } from '@/data/company-data';
import PageHeader from '@/components/shared/PageHeader';
import BackButton from '@/components/shared/BackButton';
import ScorePill from '@/components/analysis/ScorePill';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { FileText } from 'lucide-react';
import type { ScorecardMetric } from '@/lib/types';


export default function ScorecardPage({ params }: { params: { id: string } }) {
  const company = getCompanyById(params.id);

  if (!company) {
    notFound();
  }

  const { scorecardData } = company;

  return (
    <div>
      <PageHeader title={company.companyName} subtitle={company.ticker}>
        <div className="flex items-center gap-4">
          <Button asChild variant="outline">
            <Link href={`/collection/${company.id}/thesis`}>
              <FileText className="mr-2 h-4 w-4" />
              View Thesis
            </Link>
          </Button>
          <BackButton />
        </div>
      </PageHeader>
      
      <div className="px-4 pb-6 sm:px-6 space-y-8">
        <Card className="shadow-neu dark:shadow-neu-dark border-none rounded-2xl">
          <CardContent className="p-6 flex flex-col items-center text-center">
            <div className="w-32 h-32 rounded-full flex items-center justify-center shadow-neu-inset dark:shadow-neu-dark-inset">
                <span className="text-5xl font-bold text-primary">{scorecardData.overallScore.toFixed(2)}</span>
            </div>
            <p className="mt-4 text-sm font-medium text-muted-foreground">Overall Score</p>
            <p className="mt-4 max-w-xl text-foreground">
              {scorecardData.quickBlurb}
            </p>
          </CardContent>
        </Card>

        {scorecardData.categories.map((category) => (
          <Card key={category.name} className="shadow-neu-inset dark:shadow-neu-dark-inset border-none bg-transparent rounded-2xl">
            <CardHeader>
              <CardTitle>{category.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {category.metrics.map((metric: ScorecardMetric) => (
                  <li key={metric.metric} className="flex justify-between items-center">
                    <p className="text-muted-foreground">{metric.metric}</p>
                    <div className="flex items-center gap-4">
                      <p className="font-semibold text-foreground">{metric.value}</p>
                      <ScorePill score={metric.score} />
                    </div>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}


export async function generateStaticParams() {
  return companies.map((company) => ({
    id: company.id,
  }));
}
