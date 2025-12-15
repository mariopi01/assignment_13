import { useState } from "react";
import { Star, MapPin, Loader2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

// --- TYPES ---
interface Restaurant {
  id: number;
  name: string;
  star: number;
  place: string;
  logo: string;
  images: string[];
  category: string;
  reviewCount: number;
  menuCount: number;
  priceRange: {
    min: number;
    max: number;
  };
  distance: number;
}

interface ApiResponse {
  success: boolean;
  message: string;
  data: {
    restaurants: Restaurant[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  };
}

// --- FILTER OPTIONS ---
const DISTANCE_OPTIONS = [
  { label: "Nearby", value: 10 },
  { label: "Within 1 km", value: 1 },
  { label: "Within 3 km", value: 3 },
  { label: "Within 5 km", value: 5 },
];

export default function Category() {
  // --- STATES FOR FILTERS ---
  const [locationParam] = useState("Jakarta"); 
  
  const [selectedRange, setSelectedRange] = useState<number | null>(null);
  
  const [priceMinInput, setPriceMinInput] = useState<string>("");
  const [priceMaxInput, setPriceMaxInput] = useState<string>("");
  
  // State actual yang dikirim ke API
  const [priceFilter, setPriceFilter] = useState<{ min?: number; max?: number }>({});

  const [selectedRatings, setSelectedRatings] = useState<number[]>([]);

  // --- QUERY CONSTRUCTION ---
  const minRatingParam = selectedRatings.length > 0 ? Math.min(...selectedRatings) : undefined;

  // --- FETCH DATA ---
  const { data: apiData, isLoading, isError } = useQuery({
    queryKey: ["allRestaurants", locationParam, selectedRange, priceFilter, minRatingParam],
    queryFn: async () => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const params: Record<string, any> = {
        location: locationParam,
        page: 1,
        limit: 20,
      };

      if (selectedRange) params.range = selectedRange;
      if (priceFilter.min) params.priceMin = priceFilter.min;
      if (priceFilter.max) params.priceMax = priceFilter.max;
      if (minRatingParam) params.rating = minRatingParam;

      const response = await axios.get<ApiResponse>(
        "https://restaurant-be-400174736012.asia-southeast2.run.app/api/resto",
        { params }
      );
      return response.data;
    },
  });

  const restaurants = apiData?.data?.restaurants || [];

  // --- HANDLERS ---

  const handleRangeChange = (value: number) => {
    setSelectedRange((prev) => (prev === value ? null : value));
  };

  const handleRatingChange = (star: number) => {
    setSelectedRatings((prev) => 
      prev.includes(star) ? prev.filter((r) => r !== star) : [...prev, star]
    );
  };

  const handlePriceBlur = () => {
    const min = parseInt(priceMinInput) || undefined;
    const max = parseInt(priceMaxInput) || undefined;
    setPriceFilter({ min, max });
  };

  return (
    <div className="w-full min-h-screen bg-gray-50 font-sans pb-20">
      
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 pt-25">
        
        {/* 1. MAIN TITLE */}
        <h1 className="text-3xl md:text-4xl font-extrabold text-[#0A0D12] mb-8">
          All Restaurant
        </h1>

        {/* MAIN LAYOUT */}
        <div className="flex flex-col lg:flex-row gap-6 items-start">

          {/* 2. GRID KIRI (FILTER SECTION) */}
          <aside className="w-full lg:w-[266px] min-h-[792px] bg-white rounded-xl p-4 flex flex-col gap-6 shadow-[0px_0px_20px_0px_#CBCACA40]">
            
            {/* a. Text FILTER */}
            <div className="flex justify-between items-center">
              <span className="font-extrabold text-lg text-[#0A0D12]">FILTER</span>
            </div>

            {/* b-f. Distance Filter */}
            <div className="flex flex-col gap-3">
              <h3 className="font-bold text-base text-[#0A0D12]">Distance</h3>
              <div className="flex flex-col gap-3">
                {DISTANCE_OPTIONS.map((opt) => (
                  <label key={opt.value} className="flex items-center gap-3 cursor-pointer group">
                    <input 
                      type="checkbox" 
                      checked={selectedRange === opt.value}
                      onChange={() => handleRangeChange(opt.value)}
                      className="peer h-5 w-5 rounded border-gray-300 text-primary-100 focus:ring-primary-100 cursor-pointer accent-primary-100" 
                    />
                    <span className="text-sm font-medium text-gray-600 group-hover:text-[#0A0D12] transition-colors">
                      {opt.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* g. Horizontal Line */}
            <hr className="border-neutral-300" />

            {/* h-j. Price Filter */}
            <div className="flex flex-col gap-3">
              <h3 className="font-bold text-base text-[#0A0D12]">Price</h3>
              
              {/* Minimum Price */}
              <div className="relative w-full lg:w-[234px] h-[54px]">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-medium">Rp</span>
                <input
                  type="number"
                  value={priceMinInput}
                  onChange={(e) => setPriceMinInput(e.target.value)}
                  onBlur={handlePriceBlur}
                  onKeyDown={(e) => e.key === 'Enter' && handlePriceBlur()}
                  placeholder="Minimum price"
                  className="w-full h-full pl-10 pr-3 rounded-lg border border-neutral-300 text-sm outline-none focus:border-primary-100 transition-colors placeholder:text-gray-400"
                />
              </div>

              {/* Maximum Price */}
              <div className="relative w-full lg:w-[234px] h-[54px]">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-medium">Rp</span>
                <input
                  type="number"
                  value={priceMaxInput}
                  onChange={(e) => setPriceMaxInput(e.target.value)}
                  onBlur={handlePriceBlur}
                  onKeyDown={(e) => e.key === 'Enter' && handlePriceBlur()}
                  placeholder="Maximum price"
                  className="w-full h-full pl-10 pr-3 rounded-lg border border-neutral-300 text-sm outline-none focus:border-primary-100 transition-colors placeholder:text-gray-400"
                />
              </div>
            </div>

            {/* k. Horizontal Line */}
            <hr className="border-neutral-300" />

            {/* l-q. Rating Filter */}
            <div className="flex flex-col gap-3">
              <h3 className="font-bold text-base text-[#0A0D12]">Rating</h3>
              <div className="flex flex-col gap-3">
                {[5, 4, 3, 2, 1].map((star) => (
                  <label key={star} className="flex items-center gap-3 cursor-pointer group">
                    <input 
                      type="checkbox" 
                      checked={selectedRatings.includes(star)}
                      onChange={() => handleRatingChange(star)}
                      className="peer h-5 w-5 rounded border-gray-300 text-primary-100 focus:ring-primary-100 cursor-pointer accent-primary-100" 
                    />
                    <div className="flex items-center gap-1.5">
                      <Star size={20} className="fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium text-gray-600 pt-0.5 group-hover:text-[#0A0D12]">
                        {star}
                      </span>
                    </div>
                  </label>
                ))}
              </div>
            </div>

          </aside>

          {/* 3. GRID KANAN (RESTAURANT CARD LIST) */}
          <div className="flex-1 w-full lg:max-w-[894px]">
            
            {/* Loading State */}
            {isLoading && (
              <div className="w-full h-60 flex items-center justify-center">
                <Loader2 className="w-10 h-10 animate-spin text-primary-100" />
              </div>
            )}

            {/* Error State */}
            {isError && (
              <div className="w-full h-60 flex items-center justify-center text-red-500 font-bold">
                Failed to load restaurants.
              </div>
            )}

            {/* Empty State */}
            {!isLoading && !isError && restaurants.length === 0 && (
              <div className="w-full h-60 flex items-center justify-center text-gray-500 font-medium">
                No restaurants match your filter.
              </div>
            )}

            {/* Grid Container: 2 Kolom pada layar >= md */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              
              {!isLoading && restaurants.map((resto) => (
                <div 
                  key={resto.id}
                  className="relative w-full h-[152px] bg-white rounded-2xl p-4 flex gap-3 shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer"
                >
                  
                  {/* Kiri: Logo */}
                  <img 
                    src={resto.logo || "/icon_all_restaurant.png"} 
                    alt={resto.name}
                    className="w-[120px] h-[120px] rounded-xl object-cover shrink-0 bg-gray-100"
                  />

                  {/* Kanan: Info */}
                  <div className="flex flex-col justify-center gap-1.5 flex-1 min-w-0">
                    
                    <h3 className="font-bold text-lg text-[#0A0D12] truncate">
                      {resto.name}
                    </h3>

                    <div className="flex items-center gap-1 text-yellow-500">
                      <Star size={16} fill="currentColor" />
                      <span className="text-sm font-bold text-[#0A0D12] pt-0.5">
                        {resto.star}
                      </span>
                      <span className="text-xs text-gray-400 ml-1">
                        ({resto.reviewCount})
                      </span>
                    </div>

                    <div className="flex items-center gap-1 text-gray-500 text-sm mt-1">
                      <MapPin size={14} />
                      <span className="truncate max-w-[100px]">
                        {resto.place}
                      </span>
                      <span className="text-gray-300">•</span>
                      <span className="text-primary-100 font-semibold">
                        {resto.distance ? `${resto.distance.toFixed(1)} km` : '- km'}
                      </span>
                    </div>

                    {/* Additional Info: Category & Price */}
                    <div className="text-xs text-gray-400 truncate mt-1">
                      {resto.category} • {formatRupiah(resto.priceRange?.min)} - {formatRupiah(resto.priceRange?.max)}
                    </div>

                  </div>

                </div>
              ))}

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

// Helper untuk format rupiah
function formatRupiah(amount?: number) {
  if (!amount) return "Rp 0";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}