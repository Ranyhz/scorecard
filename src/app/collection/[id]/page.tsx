'use client';

import { useState, useEffect } from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { getCompanyById, type Company } from '@/data/company-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import PageHeader from '@/components/shared/PageHeader';
import BackButton from '@/components/shared/BackButton';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { FileText } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function HoldingDetailPage({ params }: { params: { id: string } }) {
  const [company, setCompany] = useState<Company | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      const companyData = await getCompanyById(params.id);
      if (!companyData) {
        notFound();
      }
      setCompany(companyData);
      setIsLoading(false);
    }
    loadData();
  }, [params.id]);


  if (isLoading || !company) {
    return (
      <div>
        <PageHeader title={<Skeleton className="h-8 w-48" />} subtitle={<Skeleton className="h-6 w-20" />}>
          <div className="flex items-center gap-4">
            <Skeleton className="h-10 w-36" />
            <Skeleton className="h-10 w-10" />
          </div>
        </PageHeader>
        
        <div className="px-4 sm:px-6">
          <Skeleton className="h-5 w-full max-w-2xl" />
        </div>

        <div className="p-4 sm:p-6 space-y-8">
          <Card className="shadow-neu-inset dark:shadow-neu-dark-inset border-none bg-transparent">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <Skeleton className="w-10 h-10 rounded-full" />
                <Skeleton className="h-7 w-48" />
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {[...Array(2)].map((_, i) => (
                <div key={i}>
                  {i > 0 && <Separator className="my-6" />}
                  <Skeleton className="h-6 w-32 mb-4" />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 text-sm">
                    {[...Array(6)].map((_, j) => (
                      <div key={j}>
                        <Skeleton className="h-4 w-24 mb-1" />
                        <Skeleton className="h-5 w-32" />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="shadow-neu-inset dark:shadow-neu-dark-inset border-none bg-transparent">
            <CardHeader>
              <CardTitle><Skeleton className="h-7 w-32" /></CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 text-sm">
                  {[...Array(8)].map((_, j) => (
                      <div key={j}>
                        <Skeleton className="h-4 w-24 mb-1" />
                        <Skeleton className="h-5 w-32" />
                      </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const logo = PlaceHolderImages.find(img => img.id === company.logoId);

  return (
    <div>
      <PageHeader title={company.companyName} subtitle={company.ticker}>
        <div className="flex items-center gap-4">
          <Button asChild variant="outline">
            <Link href={`/analysis/scorecard/${company.id}`}>View Scorecard</Link>
          </Button>
          <BackButton />
        </div>
      </PageHeader>
      
      <div className="px-4 sm:px-6">
        <p className="text-sm text-muted-foreground italic">&quot;{company.attributes.latestNews}&quot;</p>
      </div>

      <div className="p-4 sm:p-6 space-y-8">
        <Card className="shadow-neu-inset dark:shadow-neu-dark-inset border-none bg-transparent">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              {logo && (
                <Image
                  src={logo.imageUrl}
                  alt={`${company.companyName} logo`}
                  width={40}
                  height={40}
                  className="rounded-full"
                  data-ai-hint={logo.imageHint}
                />
              )}
              Business Lines
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {company.businessLines.map((line, index) => (
              <div key={line.name}>
                {index > 0 && <Separator className="my-6" />}
                <h3 className="text-lg font-semibold text-primary">{line.name}</h3>
                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 text-sm">
                  <MetricItem label="Key Metrics" value={line.keyMetrics} />
                  <MetricItem label="Growth Driver" value={line.growthDriver} />
                  <MetricItem label="Advantage" value={line.advantage} />
                  <MetricItem label="Use Case Solved" value={line.useCaseSolved} />
                  <MetricItem label="Market Position" value={line.relativePosition} />
                  <MetricItem label="Quantified Position" value={line.quantifiedPosition} />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="shadow-neu-inset dark:shadow-neu-dark-inset border-none bg-transparent">
          <CardHeader>
            <CardTitle>Attributes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 text-sm">
                {Object.entries(company.attributes).map(([key, value]) => (
                    <MetricItem key={key} label={key} value={value} />
                ))}
            </div>
          </CardContent>
        </Card>


        <div className="text-center">
            <Button asChild size="lg" className="shadow-neu dark:shadow-neu-dark hover:shadow-neu-pressed hover:dark:shadow-neu-dark-pressed">
                <Link href={`/collection/${company.id}/thesis`}>
                    <FileText className="mr-2 h-5 w-5" />
                    Read Investment Thesis
                </Link>
            </Button>
        </div>
      </div>
    </div>
  );
}

const MetricItem = ({ label, value }: { label: string; value: string }) => (
  <div>
    <p className="font-medium text-muted-foreground">{label}</p>
    <p className="font-semibold text-foreground">{value}</p>
  </div>
);
