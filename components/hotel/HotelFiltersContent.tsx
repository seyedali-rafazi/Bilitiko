'use client';

import { RotateCcw } from 'lucide-react';
import { HotelIcon } from '@/components/icons/BilitikoIcons';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/shadcn/card';
import { Checkbox } from '@/components/ui/shadcn/checkbox';
import { Label } from '@/components/ui/shadcn/label';
import { Separator } from '@/components/ui/shadcn/separator';
import { toPersianNum } from '@/lib/utils';

export interface HotelTypeOption {
  label: string;
  count: number;
}

export interface HotelProviderOption {
  slug: string;
  name: string;
  count: number;
}

export interface HotelFiltersContentProps {
  totalCount: number;
  filteredCount: number;
  priceBounds: { min: number; max: number };
  maxPrice: number;
  onMaxPriceChange: (value: number) => void;
  availableTypes: HotelTypeOption[];
  selectedTypes: string[];
  onToggleType: (label: string) => void;
  availableProviders: HotelProviderOption[];
  selectedProviders: string[];
  onToggleProvider: (slug: string) => void;
  minRating: number;
  onMinRatingChange: (rating: number) => void;
  onResetFilters: () => void;
  hasActiveFilters: boolean;
  compact?: boolean;
}

const RATING_OPTIONS = [
  { value: 0, label: 'همه' },
  { value: 3.5, label: '۳.۵+' },
  { value: 4, label: '۴+' },
  { value: 4.5, label: '۴.۵+' },
];

export default function HotelFiltersContent({
  totalCount,
  filteredCount,
  priceBounds,
  maxPrice,
  onMaxPriceChange,
  availableTypes,
  selectedTypes,
  onToggleType,
  availableProviders,
  selectedProviders,
  onToggleProvider,
  minRating,
  onMinRatingChange,
  onResetFilters,
  hasActiveFilters,
  compact = false,
}: HotelFiltersContentProps) {
  const idPrefix = compact ? 'mobile' : 'desktop';
  const effectiveMaxPrice =
    priceBounds.max > 0 ? Math.min(maxPrice, priceBounds.max) : 0;

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="pb-2 flex flex-row items-center justify-between space-y-0">
          <CardTitle className="flex items-center gap-2 text-sm">
            <HotelIcon className="h-4 w-4 text-primary" />
            اقامتگاه‌های موجود
          </CardTitle>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1 text-xs text-primary-blue hover:underline"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>بازنشانی</span>
            </button>
          )}
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold text-primary">
            {filteredCount.toLocaleString('fa-IR')}
          </p>
          <p className="text-xs text-muted-foreground">
            از {totalCount.toLocaleString('fa-IR')} اقامتگاه بارگذاری‌شده
          </p>
        </CardContent>
      </Card>

      {priceBounds.max > priceBounds.min && (
        <FilterSection title="حداکثر قیمت هر شب">
          <div className="flex items-center justify-between text-xs font-semibold text-neutral-gray8 mb-2">
            <span>تا سقف</span>
            <span className="text-primary-blue">
              {effectiveMaxPrice.toLocaleString('fa-IR')} تومان
            </span>
          </div>
          <input
            type="range"
            min={priceBounds.min}
            max={priceBounds.max}
            step={100000}
            value={effectiveMaxPrice}
            onChange={(e) => onMaxPriceChange(Number(e.target.value))}
            className="w-full accent-primary-blue cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-muted-foreground mt-1.5">
            <span>{priceBounds.min.toLocaleString('fa-IR')}</span>
            <span>{priceBounds.max.toLocaleString('fa-IR')}</span>
          </div>
        </FilterSection>
      )}

      {availableProviders.length > 1 && (
        <FilterSection title="سایت ارائه‌دهنده">
          <div className="space-y-3">
            {availableProviders.map(({ slug, name, count }) => {
              const id = `${idPrefix}-provider-${slug}`;
              return (
                <div key={slug} className="flex items-center gap-2">
                  <Checkbox
                    id={id}
                    checked={selectedProviders.includes(slug)}
                    onCheckedChange={() => onToggleProvider(slug)}
                  />
                  <Label
                    htmlFor={id}
                    className="flex-1 cursor-pointer text-sm font-normal"
                  >
                    {name}
                  </Label>
                  <span className="text-xs text-muted-foreground">
                    {toPersianNum(count)}
                  </span>
                </div>
              );
            })}
          </div>
        </FilterSection>
      )}

      {availableTypes.length > 0 && (
        <FilterSection title="نوع اقامتگاه">
          <div className="space-y-3">
            {availableTypes.map(({ label, count }) => {
              const id = `${idPrefix}-type-${label}`;
              return (
                <div key={label} className="flex items-center gap-2">
                  <Checkbox
                    id={id}
                    checked={selectedTypes.includes(label)}
                    onCheckedChange={() => onToggleType(label)}
                  />
                  <Label
                    htmlFor={id}
                    className="flex-1 cursor-pointer text-sm font-normal"
                  >
                    {label}
                  </Label>
                  <span className="text-xs text-muted-foreground">
                    {toPersianNum(count)}
                  </span>
                </div>
              );
            })}
          </div>
        </FilterSection>
      )}

      <FilterSection title="حداقل امتیاز مهمانان">
        <div className="flex flex-wrap gap-2">
          {RATING_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => onMinRatingChange(opt.value)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                minRating === opt.value
                  ? 'bg-primary-blue text-white border-primary-blue'
                  : 'bg-white text-neutral-gray7 border-neutral-gray2 hover:border-primary-blue'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </FilterSection>
    </div>
  );
}

function FilterSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm">{title}</CardTitle>
        <Separator />
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}
