import { companies } from '@/data/company-data';
import CompanyCard from '@/components/collection/CompanyCard';
import PageHeader from '@/components/shared/PageHeader';
import { RectangleGrid2x2 } from 'lucide-react';

export default function CollectionPage() {
  return (
    <div className="space-y-6">
      <PageHeader 
        title="Collection" 
        subtitle="Your calm, curated collection of businesses." 
        icon={RectangleGrid2x2}
      />
      <div className="px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {companies.map((company) => (
          <CompanyCard key={company.id} company={company} />
        ))}
      </div>
    </div>
  );
}
