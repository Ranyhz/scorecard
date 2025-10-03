
'use client';

import { useState } from 'react';
import { companies } from '@/data/company-data';
import CompanyCard from '@/components/collection/CompanyCard';
import PageHeader from '@/components/shared/PageHeader';
import { LayoutGrid } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function CollectionPage() {
  const [filter, setFilter] = useState('all');

  const heldCompanies = companies.filter(
    (company) => company.attributes['holding'] === 'Yes'
  );
  const displayedCompanies = filter === 'held' ? heldCompanies : companies;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Collection"
        subtitle="Your calm, curated collection of businesses."
        icon={LayoutGrid}
      />
      <Tabs
        defaultValue="all"
        className="w-full px-4 sm:px-6"
        onValueChange={setFilter}
      >
        <TabsList className="mx-auto h-12 p-2 rounded-2xl shadow-neu-inset dark:shadow-neu-dark-inset bg-transparent">
          <TabsTrigger
            value="all"
            className="h-full rounded-xl data-[state=active]:shadow-neu data-[state=active]:dark:shadow-neu-dark text-muted-foreground data-[state=active]:text-primary font-semibold transition-all duration-200"
          >
            All
          </TabsTrigger>
          <TabsTrigger
            value="held"
            className="h-full rounded-xl data-[state=active]:shadow-neu data-[state=active]:dark:shadow-neu-dark text-muted-foreground data-[state=active]:text-primary font-semibold transition-all duration-200"
          >
            Held
          </TabsTrigger>
        </TabsList>
        <TabsContent value="all" className="mt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {companies.map((company) => (
              <CompanyCard key={company.id} company={company} />
            ))}
          </div>
        </TabsContent>
        <TabsContent value="held" className="mt-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {heldCompanies.map((company) => (
              <CompanyCard key={company.id} company={company} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
