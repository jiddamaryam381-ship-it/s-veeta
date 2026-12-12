import { useMemo, useState } from 'react';
import { RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { Vehicle } from '../types/vehicle';
import { VehicleCard } from './VehicleCard';

interface InventoryPageProps {
  vehicles: Vehicle[];
  onSelectVehicle: (vehicle: Vehicle) => void;
}

type PriceRange = 'all' | 'under-7m' | '7m-12m' | 'above-12m';
type SortOption = 'newest' | 'price-asc' | 'price-desc' | 'year-desc';

export function InventoryPage({ vehicles, onSelectVehicle }: InventoryPageProps) {
  const [search, setSearch] = useState('');
  const [priceRange, setPriceRange] = useState<PriceRange>('all');
  const [yearFilter, setYearFilter] = useState<string>('all');
  const [conditionFilter, setConditionFilter] = useState<string>('all');
  const [transmissionFilter, setTransmissionFilter] = useState<string>('all');
  const [locationFilter, setLocationFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('Available');
  const [sortBy, setSortBy] = useState<SortOption>('newest');

  const years = useMemo(() => {
    const unique = Array.from(new Set(vehicles.map((v) => v.year)));
    return unique.sort((a, b) => b - a);
  }, [vehicles]);

  const locations = useMemo(() => {
    return Array.from(new Set(vehicles.map((v) => v.location))).sort();
  }, [vehicles]);

  const filteredVehicles = useMemo(() => {
    const q = search.trim().toLowerCase();

    const list = vehicles.filter((v) => {
      if (statusFilter !== 'all' && v.status !== statusFilter) return false;
      if (q) {
        const hay = `${v.make} ${v.model} ${v.trim} ${v.year} ${v.location} ${v.color}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (yearFilter !== 'all' && String(v.year) !== yearFilter) return false;
      if (conditionFilter !== 'all' && v.condition !== conditionFilter) return false;
      if (transmissionFilter !== 'all' && v.transmission !== transmissionFilter) return false;
      if (locationFilter !== 'all' && v.location !== locationFilter) return false;

      if (priceRange !== 'all') {
        if (v.priceNaira === null) return false;
        if (priceRange === 'under-7m' && v.priceNaira >= 7000000) return false;
        if (
          priceRange === '7m-12m' &&
          (v.priceNaira < 7000000 || v.priceNaira > 12000000)
        )
          return false;
        if (priceRange === 'above-12m' && v.priceNaira <= 12000000) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'newest') return b.postedDate.localeCompare(a.postedDate);
      if (sortBy === 'year-desc') return b.year - a.year;
      if (sortBy === 'price-asc') {
        if (a.priceNaira === null) return 1;
        if (b.priceNaira === null) return -1;
        return a.priceNaira - b.priceNaira;
      }
      if (sortBy === 'price-desc') {
        if (a.priceNaira === null) return 1;
        if (b.priceNaira === null) return -1;
        return b.priceNaira - a.priceNaira;
      }
      return 0;
    });
  }, [
    vehicles,
    search,
    priceRange,
    yearFilter,
    conditionFilter,
    transmissionFilter,
    locationFilter,
    statusFilter,
    sortBy,
  ]);

  const resetFilters = () => {
    setSearch('');
    setPriceRange('all');
    setYearFilter('all');
    setConditionFilter('all');
    setTransmissionFilter('all');
    setLocationFilter('all');
    setStatusFilter('Available');
    setSortBy('newest');
  };

  const hasActiveFilters =
    search !== '' ||
    priceRange !== 'all' ||
    yearFilter !== 'all' ||
    conditionFilter !== 'all' ||
    transmissionFilter !== 'all' ||
    locationFilter !== 'all' ||
    statusFilter !== 'Available';

  return (
    <section className="py-12 sm:py-16 bg-[#070708] min-h-[75vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="pb-8 border-b border-white/[0.08] flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#D4AF37]">
              Verified Dealership Stock
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#F5F5F7]">
              Browse Our Vehicles
            </h1>
            <p className="mt-2 text-sm text-[#A1A1AA]">
              Foreign-used (Belgium standard) and clean Nigerian-used cars in Katsina,
              Kaduna, Kano, and Abuja.
            </p>
          </div>
          <p className="font-mono-tabular text-xs text-[#A1A1AA] whitespace-nowrap">
            Showing {filteredVehicles.length} of {vehicles.length} vehicles
          </p>
        </div>

        {/* Search & Filters Panel */}
        <div className="mt-8 p-5 sm:p-6 bg-[#111114] border border-white/[0.08]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Search by Make/Model */}
            <div className="lg:col-span-4 relative">
              <label htmlFor="inventory-search" className="sr-only">
                Search by make or model
              </label>
              <Search
                className="w-4 h-4 text-[#A1A1AA] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="inventory-search"
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search make, model, or city (e.g. GLK, BMW, Katsina)..."
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#070708] border border-white/15 text-[#F5F5F7] placeholder:text-[#A1A1AA]/60 focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            {/* Price Filter */}
            <div className="lg:col-span-2">
              <label htmlFor="filter-price" className="sr-only">
                Filter by price
              </label>
              <select
                id="filter-price"
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value as PriceRange)}
                className="w-full px-3 py-2.5 text-sm bg-[#070708] border border-white/15 text-[#F5F5F7] focus:outline-none focus:border-[#D4AF37]"
              >
                <option value="all">All Prices</option>
                <option value="under-7m">Under ₦7M</option>
                <option value="7m-12m">₦7M – ₦12M</option>
                <option value="above-12m">Above ₦12M</option>
              </select>
            </div>

            {/* Year Filter */}
            <div className="lg:col-span-2">
              <label htmlFor="filter-year" className="sr-only">
                Filter by year
              </label>
              <select
                id="filter-year"
                value={yearFilter}
                onChange={(e) => setYearFilter(e.target.value)}
                className="w-full px-3 py-2.5 text-sm bg-[#070708] border border-white/15 text-[#F5F5F7] focus:outline-none focus:border-[#D4AF37]"
              >
                <option value="all">All Years</option>
                {years.map((y) => (
                  <option key={y} value={String(y)}>
                    {y}
                  </option>
                ))}
              </select>
            </div>

            {/* Condition Filter */}
            <div className="lg:col-span-2">
              <label htmlFor="filter-condition" className="sr-only">
                Filter by condition
              </label>
              <select
                id="filter-condition"
                value={conditionFilter}
                onChange={(e) => setConditionFilter(e.target.value)}
                className="w-full px-3 py-2.5 text-sm bg-[#070708] border border-white/15 text-[#F5F5F7] focus:outline-none focus:border-[#D4AF37]"
              >
                <option value="all">All Conditions</option>
                <option value="Foreign Used">Foreign Used</option>
                <option value="Nigerian Used">Nigerian Used</option>
                <option value="Brand New">Brand New</option>
              </select>
            </div>

            {/* Sort */}
            <div className="lg:col-span-2">
              <label htmlFor="filter-sort" className="sr-only">
                Sort vehicles
              </label>
              <select
                id="filter-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="w-full px-3 py-2.5 text-sm bg-[#070708] border border-white/15 text-[#F5F5F7] focus:outline-none focus:border-[#D4AF37]"
              >
                <option value="newest">Newest Arrivals</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="year-desc">Year: Newest First</option>
              </select>
            </div>
          </div>

          {/* Secondary Filter Row: Transmission, Location, Status */}
          <div className="mt-4 pt-4 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs text-[#A1A1AA]">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
                <span>Refine:</span>
              </span>

              <select
                aria-label="Filter by transmission"
                value={transmissionFilter}
                onChange={(e) => setTransmissionFilter(e.target.value)}
                className="px-3 py-1.5 text-xs bg-[#070708] border border-white/15 text-[#F5F5F7] focus:outline-none focus:border-[#D4AF37]"
              >
                <option value="all">Any Transmission</option>
                <option value="Automatic">Automatic</option>
                <option value="Manual">Manual</option>
              </select>

              <select
                aria-label="Filter by location"
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="px-3 py-1.5 text-xs bg-[#070708] border border-white/15 text-[#F5F5F7] focus:outline-none focus:border-[#D4AF37]"
              >
                <option value="all">All Locations</option>
                {locations.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>

              <div className="inline-flex items-center border border-white/15 bg-[#070708] p-0.5">
                {(['Available', 'Sold', 'all'] as const).map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setStatusFilter(status)}
                    className={`px-3 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      statusFilter === status
                        ? 'bg-[#D4AF37] text-[#070708]'
                        : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                    }`}
                  >
                    {status === 'all' ? 'All Stock' : status}
                  </button>
                ))}
              </div>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D4AF37] hover:text-[#E2C56B] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>
        </div>

        {/* Results Grid */}
        {filteredVehicles.length === 0 ? (
          <div className="mt-12 p-12 text-center bg-[#111114] border border-white/[0.08]">
            <p className="font-display text-2xl text-[#F5F5F7]">
              No matching vehicles found
            </p>
            <p className="mt-2 text-sm text-[#A1A1AA]">
              Try adjusting your filters or clearing your search query to view all available
              S Veeta Cars stock.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 px-6 py-2.5 text-xs font-semibold tracking-wider uppercase bg-[#D4AF37] text-[#070708] hover:bg-[#E2C56B] transition-colors cursor-pointer"
            >
              Show Available Vehicles
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredVehicles.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                onSelect={onSelectVehicle}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
