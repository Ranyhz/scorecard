
'use client';

import { useState, useEffect } from 'react';
import { getCompanies, type Company } from '@/data/company-data';
import CompanyCard from '@/components/collection/CompanyCard';
import PageHeader from '@/components/shared/PageHeader';
import { LayoutGrid } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';

export default function CollectionPage() {
  const [filter, setFilter] = useState('all');
  const [companies, setCompanies] = useState<Company[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      const data = await getCompanies();
      setCompanies(data);
      setIsLoading(false);
    }
    loadData();
  }, []);

  const heldCompanies = companies.filter(
    (company) => company.attributes['holding'] === 'Yes'
  );
  
  const displayedCompanies = filter === 'held' ? heldCompanies : companies;

  const renderSkeletons = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="p-4 rounded-2xl space-y-4">
          <div className="flex items-start justify-between">
            <div className='flex items-center gap-4'>
              <Skeleton className="h-12 w-12 rounded-full" />
              <Skeleton className="h-6 w-32" />
            </div>
            <div className='space-y-2'>
              <Skeleton className="h-4 w-16" />
              <Skeleton className="h-4 w-12 ml-auto" />
            </div>
          </div>
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-4 w-12 self-end" />
        </div>
      ))}
    </div>
  );

  const renderContent = () => (
     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {displayedCompanies.map((company) => (
        <CompanyCard key={company.id} company={company} />
      ))}
    </div>
  )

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
           {isLoading ? renderSkeletons() : renderContent()}
        </TabsContent>
        <TabsContent value="held" className="mt-6">
          {isLoading ? renderSkeletons() : renderContent()}
        </TabsContent>
      </Tabs>
    </div>
  );
}
