'use client';

import { useState, useEffect } from 'react';
import { notFound } from 'next/navigation';
import { getCompanyById, type Company } from '@/data/company-data';
import PageHeader from '@/components/shared/PageHeader';
import BackButton from '@/components/shared/BackButton';
import { Card, CardContent } from '@/components/ui/card';
import { FileText } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function InvestmentThesisPage({ params }: { params: { id: string } }) {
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
        <PageHeader title={<Skeleton className="h-8 w-64" />} icon={FileText}>
          <Skeleton className="h-10 w-10" />
        </PageHeader>
        <div className="p-4 sm:p-6">
          <Card className="shadow-neu-inset dark:shadow-neu-dark-inset border-none bg-transparent">
            <CardContent className="p-6 sm:p-8 space-y-4">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
              <br />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
               <br />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-1/2" />
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader title={`${company.companyName} Thesis`} icon={FileText}>
        <BackButton />
      </PageHeader>
      
      <div className="p-4 sm:p-6">
        <Card className="shadow-neu-inset dark:shadow-neu-dark-inset border-none bg-transparent">
          <CardContent className="p-6 sm:p-8">
            <div className="prose dark:prose-invert max-w-none text-foreground text-base leading-relaxed">
              {company.investmentThesis.split('\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
