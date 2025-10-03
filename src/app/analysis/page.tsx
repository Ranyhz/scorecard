import { BarChartBig } from 'lucide-react';
import PageHeader from '@/components/shared/PageHeader';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import MarketMap from '@/components/analysis/MarketMap';
import ScorecardsList from '@/components/analysis/ScorecardsList';

export default function AnalysisPage() {
  return (
    <div className="flex flex-col h-full">
      <PageHeader 
        title="Analysis" 
        subtitle="Your quantitative toolkit for market sentiment and company health."
        icon={BarChartBig}
      />
      <Tabs defaultValue="market-map" className="w-full px-4 sm:px-6 flex-grow flex flex-col">
        <TabsList className="mx-auto h-12 p-2 rounded-2xl shadow-neu-inset dark:shadow-neu-dark-inset bg-transparent">
          <TabsTrigger value="market-map" className="h-full rounded-xl data-[state=active]:shadow-neu data-[state=active]:dark:shadow-neu-dark text-muted-foreground data-[state=active]:text-primary font-semibold transition-all duration-200">Market Map</TabsTrigger>
          <TabsTrigger value="scorecards" className="h-full rounded-xl data-[state=active]:shadow-neu data-[state=active]:dark:shadow-neu-dark text-muted-foreground data-[state=active]:text-primary font-semibold transition-all duration-200">Scorecards</TabsTrigger>
        </TabsList>
        <TabsContent value="market-map" className="mt-6 flex-grow">
          <MarketMap />
        </TabsContent>
        <TabsContent value="scorecards" className="mt-6">
          <ScorecardsList />
        </TabsContent>
      </Tabs>
    </div>
  );
}
