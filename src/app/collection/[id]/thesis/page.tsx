import { notFound } from 'next/navigation';
import { getCompanyById, companies } from '@/data/company-data';
import PageHeader from '@/components/shared/PageHeader';
import BackButton from '@/components/shared/BackButton';
import { Card, CardContent } from '@/components/ui/card';
import { FileText } from 'lucide-react';

export default function InvestmentThesisPage({ params }: { params: { id: string } }) {
  const company = getCompanyById(params.id);

  if (!company) {
    notFound();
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

export async function generateStaticParams() {
  return companies.map((company) => ({
    id: company.id,
  }));
}
