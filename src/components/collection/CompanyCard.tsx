'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Company } from '@/lib/types';
import { getFirstPrincipleMetric } from '@/data/company-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';
import { getStockPrice, type GetStockPriceOutput } from '@/ai/flows/get-stock-price';
import { Skeleton } from '@/components/ui/skeleton';

interface CompanyCardProps {
  company: Company;
}

const PriceData = ({ price, ytdChange }: GetStockPriceOutput) => {
  const isPositive = ytdChange >= 0;
  return (
    <div className="text-right">
      <p className="font-semibold text-foreground">${price.toFixed(2)}</p>
      <p className={cn(
        "text-sm font-medium",
        isPositive ? "text-green-600" : "text-red-600"
      )}>
        {isPositive ? '+' : ''}{(ytdChange * 100).toFixed(2)}% YTD
      </p>
    </div>
  );
};


export default function CompanyCard({ company }: CompanyCardProps) {
  const firstPrincipleMetric = getFirstPrincipleMetric(company);
  const logo = PlaceHolderImages.find(img => img.id === company.logoId);
  const [stockData, setStockData] = useState<GetStockPriceOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStockData = async () => {
      try {
        setIsLoading(true);
        const data = await getStockPrice({ ticker: company.ticker });
        setStockData(data);
      } catch (error) {
        console.error(`Failed to fetch stock price for ${company.ticker}`, error);
        setStockData(null);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStockData();
  }, [company.ticker]);

  return (
    <Link href={`/collection/${company.id}`} className="group block">
      <div className={cn(
        "h-full rounded-2xl p-4 flex flex-col justify-between transition-all duration-200",
        "shadow-neu dark:shadow-neu-dark",
        "group-hover:shadow-neu-pressed group-hover:dark:shadow-neu-dark-pressed"
      )}>
        <div>
          <div className="flex items-start justify-between">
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
              <h2 className="text-lg font-semibold text-foreground truncate">{company.companyName}</h2>
            </div>
            {isLoading ? (
              <div className="space-y-2">
                <Skeleton className="h-4 w-[60px]" />
                <Skeleton className="h-4 w-[50px] ml-auto" />
              </div>
            ) : stockData ? (
              <PriceData {...stockData} />
            ) : null}
          </div>
          <p className="mt-4 text-2xl font-bold text-primary truncate" title={firstPrincipleMetric}>
            {firstPrincipleMetric}
          </p>
        </div>
        <p className="mt-4 text-sm font-medium text-muted-foreground self-end">{company.ticker}</p>
      </div>
    </Link>
  );
}
