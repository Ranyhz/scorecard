'use client';

import { companies } from '@/data/company-data';
import Link from 'next/link';
import { cn } from '@/lib/utils';

type Item = {
  id: string;
  name: string;
  value: number;
  change: number;
};

type Rect = {
  x: number;
  y: number;
  width: number;
  height: number;
  item: Item;
};

const getChangeColor = (change: number) => {
  const percentage = change * 100;
  if (percentage >= 2) return 'bg-green-500';
  if (percentage >= 1) return 'bg-green-400';
  if (percentage > 0) return 'bg-green-300';
  if (percentage <= -2) return 'bg-red-500';
  if (percentage <= -1) return 'bg-red-400';
  if (percentage < 0) return 'bg-red-300';
  return 'bg-gray-400';
};

const squarify = (items: Item[], rect: { x: number; y: number; width: number; height: number }): Rect[] => {
  if (items.length === 0) {
    return [];
  }

  const totalValue = items.reduce((sum, item) => sum + item.value, 0);
  
  const layOutRow = (rowItems: Item[], x: number, y: number, width: number, height: number): [Rect[], {x: number, y: number, width: number, height: number}] => {
    const rowValue = rowItems.reduce((sum, item) => sum + item.value, 0);
    const isHorizontal = width > height;
    const rowSize = (rowValue / totalValue) * (isHorizontal ? height : width);

    const rects: Rect[] = [];
    let currentPos = isHorizontal ? x : y;
    
    for (const item of rowItems) {
      const itemSize = (item.value / rowValue) * (isHorizontal ? width : height);
      if (isHorizontal) {
        rects.push({ x: currentPos, y, width: itemSize, height: rowSize, item });
        currentPos += itemSize;
      } else {
        rects.push({ x, y: currentPos, width: rowSize, height: itemSize, item });
        currentPos += itemSize;
      }
    }

    const remainingRect = isHorizontal 
      ? { x, y: y + rowSize, width, height: height - rowSize }
      : { x: x + rowSize, y, width: width - rowSize, height };

    return [rects, remainingRect];
  };

  let i = 1;
  while(i < items.length) {
    // This is a simplified squarify - just splitting in half which is good enough for small N
    i++;
  }
  const mid = Math.ceil(items.length / 2);
  const firstHalf = items.slice(0, mid);
  const secondHalf = items.slice(mid);
  
  const firstHalfValue = firstHalf.reduce((sum, item) => sum + item.value, 0);
  const secondHalfValue = secondHalf.reduce((sum, item) => sum + item.value, 0);
  
  const ratio = firstHalfValue / (firstHalfValue + secondHalfValue);
  
  let rect1, rect2;
  if (rect.width > rect.height) {
    rect1 = { ...rect, width: rect.width * ratio };
    rect2 = { ...rect, x: rect.x + rect.width * ratio, width: rect.width * (1-ratio) };
  } else {
    rect1 = { ...rect, height: rect.height * ratio };
    rect2 = { ...rect, y: rect.y + rect.height * ratio, height: rect.height * (1-ratio) };
  }
  
  return [...squarify(firstHalf, rect1), ...squarify(secondHalf, rect2)];
};

export default function MarketMap() {
    const data: Item[] = companies.map(c => ({
      id: c.id,
      name: c.ticker,
      value: c.portfolioWeight,
      change: c.dailyChange,
    }));
  
    const rects = squarify(data, { x: 0, y: 0, width: 100, height: 100 });
  
    return (
      <div className="relative w-full aspect-video rounded-2xl shadow-neu-inset dark:shadow-neu-dark-inset bg-background p-2">
        {rects.map(({ x, y, width, height, item }) => (
          <Link
            key={item.id}
            href={`/analysis/scorecard/${item.id}`}
            className={cn(
                "absolute flex flex-col items-center justify-center p-2 rounded-lg text-white font-bold transition-transform duration-200 ease-in-out hover:scale-105 hover:z-10",
                getChangeColor(item.change)
            )}
            style={{
              left: `${x}%`,
              top: `${y}%`,
              width: `${width}%`,
              height: `${height}%`,
            }}
          >
            <span className="text-sm md:text-base">{item.name}</span>
            <span className="text-xs md:text-sm">{(item.change * 100).toFixed(2)}%</span>
          </Link>
        ))}
      </div>
    );
  }
