'use client';

import { useState, useEffect, useCallback } from 'react';
import { FileText } from 'lucide-react';
import PageHeader from '@/components/shared/PageHeader';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';

const debounce = <F extends (...args: any[]) => any>(func: F, waitFor: number) => {
  let timeout: NodeJS.Timeout | null = null;
  return (...args: Parameters<F>): void => {
    if (timeout) {
      clearTimeout(timeout);
    }
    timeout = setTimeout(() => func(...args), waitFor);
  };
};

export default function MyThesisPage() {
  const [thesis, setThesis] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const savedThesis = localStorage.getItem('investmentThesis');
      if (savedThesis) {
        setThesis(savedThesis);
      }
    } catch (error) {
      console.error('Could not load thesis from local storage', error);
    }
    setIsLoaded(true);
  }, []);

  const saveThesis = useCallback((value: string) => {
    setIsSaving(true);
    try {
        localStorage.setItem('investmentThesis', value);
        setTimeout(() => {
            setIsSaving(false);
            toast({
              title: 'Thesis Saved',
              description: 'Your investment philosophy has been updated.',
            });
        }, 500);
    } catch (error) {
        console.error('Could not save thesis to local storage', error);
        toast({
            variant: 'destructive',
            title: 'Error',
            description: 'Could not save your thesis.',
        });
        setIsSaving(false);
    }
  }, [toast]);

  const debouncedSave = useCallback(debounce(saveThesis, 1000), [saveThesis]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newThesis = e.target.value;
    setThesis(newThesis);
    setIsSaving(true);
    debouncedSave(newThesis);
  };
  
  if (!isLoaded) {
      return (
          <div className="p-6">
              <div className="w-full h-96 bg-muted animate-pulse rounded-2xl"></div>
          </div>
      )
  }

  return (
    <div>
      <PageHeader 
        title="My Thesis"
        subtitle="Your overarching investment philosophy to keep you grounded in your strategy." 
        icon={FileText}
      />
      <div className="p-4 sm:p-6">
        <div className="relative">
          <Textarea
            value={thesis}
            onChange={handleChange}
            placeholder="Write down your investment philosophy, guiding principles, and long-term strategy..."
            className="min-h-[60vh] rounded-2xl p-6 text-base leading-relaxed shadow-neu-inset dark:shadow-neu-dark-inset bg-transparent focus-visible:ring-primary"
          />
           <div className="absolute bottom-4 right-4 text-sm text-muted-foreground">
             {isSaving ? 'Saving...' : 'Saved'}
          </div>
        </div>
      </div>
    </div>
  );
}
