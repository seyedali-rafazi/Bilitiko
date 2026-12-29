"use client";

import {
  useState,
  useRef,
  useEffect,
  useLayoutEffect,
  useCallback,
  useMemo,
} from "react";
import { createPortal } from "react-dom";
import {
  PinIcon,
  SearchIcon,
  PlaneTakeoffIcon,
  BusIcon,
  TrainIcon,
  HotelIcon,
} from "@/components/icons/BilitikoIcons";
import { cn } from "@/lib/utils";
import type { City } from "@/lib/types";

const DROPDOWN_MIN_WIDTH = 340;
const DROPDOWN_MAX_WIDTH = 380;
const VIEWPORT_PADDING = 16;
const DROPDOWN_GAP = 8;

interface AirportSelectProps {
  value: string;
  onChange: (code: string) => void;
  airports: City[];
  label?: string;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  showCode?: boolean;
  iconType?: "plane" | "bus" | "train" | "hotel";
  error?: string;
  className?: string;
  triggerClassName?: string;
}

function normalizePersian(text: string): string {
  return text
    .toLowerCase()
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/\u200c/g, " ")
    .trim();
}

export default function AirportSelect({
  value,
  onChange,
  airports,
  label,
  placeholder = "انتخاب شهر",
  searchPlaceholder = "جستجوی مبدا",
  emptyText = "موردی یافت نشد",
  showCode = true,
  iconType = "plane",
  error,
  className,
  triggerClassName,
}: AirportSelectProps) {
  const ItemIcon =
    iconType === "bus"
      ? BusIcon
      : iconType === "train"
        ? TrainIcon
        : iconType === "hotel"
          ? HotelIcon
          : PlaneTakeoffIcon;
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [mounted, setMounted] = useState(false);
  const [dropdownStyle, setDropdownStyle] = useState<React.CSSProperties>({});

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const selectedAirport = useMemo(
    () => airports.find((a) => a.code === value),
    [airports, value]
  );

  const filteredAirports = useMemo(() => {
    const q = normalizePersian(query);
    if (!q) return airports;
    return airports.filter((a) => {
      const name = normalizePersian(a.name);
      const airport = normalizePersian(a.airport || "");
      const province = normalizePersian(a.province || "");
      const code = a.code.toLowerCase();
      return (
        name.includes(q) ||
        airport.includes(q) ||
        province.includes(q) ||
        code.includes(q)
      );
    });
  }, [airports, query]);

  const { popularItems, otherItems, hasGroupedView } = useMemo(() => {
    if (query.trim()) {
      return { popularItems: [], otherItems: filteredAirports, hasGroupedView: false };
    }
    const popular = filteredAirports.filter((a) => a.isPopular);
    const others = filteredAirports.filter((a) => !a.isPopular);
    const grouped = popular.length > 0 && others.length > 0;
    return {
      popularItems: grouped ? popular : [],
      otherItems: grouped ? others : filteredAirports,
      hasGroupedView: grouped,
    };
  }, [filteredAirports, query]);

  const allSectionLabel =
    iconType === "bus"
      ? "همه شهرها و پایانه‌ها"
      : iconType === "train"
        ? "همه ایستگاه‌های راه‌آهن"
        : iconType === "hotel"
          ? "همه شهرها"
          : "همه فرودگاه‌ها";

  const updateDropdownPosition = useCallback(() => {
    const trigger = triggerRef.current;
    const dropdown = dropdownRef.current;
    if (!trigger || !dropdown) return;

    const triggerRect = trigger.getBoundingClientRect();
    const maxWidth = window.innerWidth - VIEWPORT_PADDING * 2;
    const desiredWidth = Math.max(triggerRect.width, DROPDOWN_MIN_WIDTH);
    const width = Math.min(desiredWidth, DROPDOWN_MAX_WIDTH, maxWidth);

    const dropdownHeight = dropdown.offsetHeight || 400;
    const spaceBelow =
      window.innerHeight - triggerRect.bottom - VIEWPORT_PADDING;
    const spaceAbove = triggerRect.top - VIEWPORT_PADDING;

    const openAbove =
      spaceBelow < dropdownHeight + DROPDOWN_GAP && spaceAbove > spaceBelow;

    let top = openAbove
      ? triggerRect.top - dropdownHeight - DROPDOWN_GAP
      : triggerRect.bottom + DROPDOWN_GAP;

    top = Math.max(
      VIEWPORT_PADDING,
      Math.min(top, window.innerHeight - dropdownHeight - VIEWPORT_PADDING)
    );

    // Align right edge of dropdown with right edge of trigger (RTL)
    let left = triggerRect.right - width;
    left = Math.max(
      VIEWPORT_PADDING,
      Math.min(left, window.innerWidth - width - VIEWPORT_PADDING)
    );

    setDropdownStyle({
      position: "fixed",
      top,
      left,
      width,
      zIndex: 9999,
    });
  }, []);

  useLayoutEffect(() => {
    if (!isOpen) return;
    updateDropdownPosition();

    const handleReposition = () => updateDropdownPosition();
    window.addEventListener("resize", handleReposition);
    window.addEventListener("scroll", handleReposition, true);
    return () => {
      window.removeEventListener("resize", handleReposition);
      window.removeEventListener("scroll", handleReposition, true);
    };
  }, [isOpen, updateDropdownPosition, filteredAirports.length]);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        searchInputRef.current?.focus();
      }, 20);
      return () => clearTimeout(timer);
    } else {
      setQuery("");
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        containerRef.current?.contains(target) ||
        dropdownRef.current?.contains(target)
      ) {
        return;
      }
      setIsOpen(false);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleSelect = (code: string) => {
    onChange(code);
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className={cn("relative w-full", className)}>
      {label && <label className="field-label">{label}</label>}

      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        className={cn(
          "search-field flex items-center justify-between gap-2 text-right cursor-pointer",
          error && "border-status-error",
          isOpen && "border-primary-blue ring-2 ring-primary-blue/20",
          triggerClassName
        )}
      >
        <span
          className={cn(
            "truncate",
            selectedAirport ? "text-neutral-gray8 font-medium" : "text-neutral-gray5"
          )}
        >
          {selectedAirport ? selectedAirport.name : placeholder}
        </span>
        {selectedAirport && showCode && (
          <span
            dir="ltr"
            className="text-xs font-medium text-neutral-gray5 shrink-0 uppercase"
          >
            {selectedAirport.code}
          </span>
        )}
      </button>

      {error && <p className="text-xs text-status-error mt-1">{error}</p>}

      {isOpen &&
        mounted &&
        createPortal(
          <div
            ref={dropdownRef}
            style={dropdownStyle}
            dir="rtl"
            className="bg-white rounded-2xl border border-neutral-gray2 shadow-[0_12px_36px_rgba(15,23,42,0.14)] overflow-hidden"
          >
            {/* Top Search Bar */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-neutral-gray2">
              <PinIcon className="w-4 h-4 text-slate-600 shrink-0" />
              <input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={searchPlaceholder}
                className="flex-1 min-w-0 bg-transparent text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none text-right"
              />
              <SearchIcon className="w-5 h-5 text-slate-600 shrink-0" />
            </div>

            {/* Airports List */}
            <div
              role="listbox"
              className="max-h-[340px] overflow-y-auto airport-scrollbar py-1"
            >
              {filteredAirports.length === 0 ? (
                <div className="py-8 px-4 text-center text-sm text-slate-400">
                  {emptyText}
                </div>
              ) : (
                <>
                  {hasGroupedView && (
                    <div className="px-4 py-2 text-[11px] font-bold text-primary-blue bg-slate-50 border-b border-neutral-gray2/70">
                      پرترددترین‌ها
                    </div>
                  )}
                  {popularItems.map((airport) => {
                    const isSelected = airport.code === value;
                    return (
                      <button
                        key={airport.code}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => handleSelect(airport.code)}
                        className={cn(
                          "w-full flex items-center justify-between gap-3 px-4 py-3 text-right transition-colors cursor-pointer",
                          isSelected
                            ? "bg-primary-tint1/70"
                            : "hover:bg-slate-50"
                        )}
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <ItemIcon className="w-5 h-5 text-slate-600 shrink-0" />
                          <div className="min-w-0">
                            <div className="text-[15px] font-bold text-slate-800 leading-snug">
                              {airport.name}
                            </div>
                            {airport.airport && (
                              <div className="text-xs text-slate-500 mt-0.5 leading-relaxed truncate">
                                {airport.airport}
                              </div>
                            )}
                          </div>
                        </div>
                        {showCode && (
                          <span
                            dir="ltr"
                            className="text-xs font-medium text-slate-500 tracking-wide shrink-0 uppercase"
                          >
                            {airport.code}
                          </span>
                        )}
                      </button>
                    );
                  })}
                  {hasGroupedView && (
                    <div className="px-4 py-2 text-[11px] font-bold text-slate-500 bg-slate-50 border-y border-neutral-gray2/70 mt-1 flex items-center justify-between">
                      <span>{allSectionLabel}</span>
                      <span className="text-[10px] font-medium text-slate-400">
                        {otherItems.length} مورد
                      </span>
                    </div>
                  )}
                  {otherItems.map((airport) => {
                    const isSelected = airport.code === value;
                    return (
                      <button
                        key={airport.code}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => handleSelect(airport.code)}
                        className={cn(
                          "w-full flex items-center justify-between gap-3 px-4 py-3 text-right transition-colors cursor-pointer",
                          isSelected
                            ? "bg-primary-tint1/70"
                            : "hover:bg-slate-50"
                        )}
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <ItemIcon className="w-5 h-5 text-slate-600 shrink-0" />
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="text-[15px] font-bold text-slate-800 leading-snug truncate">
                                {airport.name}
                              </span>
                              {airport.province &&
                                iconType !== "hotel" &&
                                airport.province !== airport.name && (
                                  <span className="text-[10px] text-slate-400 shrink-0">
                                    {airport.province}
                                  </span>
                                )}
                            </div>
                            {airport.airport && (
                              <div className="text-xs text-slate-500 mt-0.5 leading-relaxed truncate">
                                {airport.airport}
                              </div>
                            )}
                          </div>
                        </div>
                        {showCode && (
                          <span
                            dir="ltr"
                            className="text-xs font-medium text-slate-500 tracking-wide shrink-0 uppercase"
                          >
                            {airport.code}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </>
              )}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
