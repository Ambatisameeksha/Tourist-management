import React, { useEffect, useState } from 'react';
import { Search, MapPin, Filter } from 'lucide-react';
import { usePackageStore } from '../store/packageStore';
import PackageCard from '../components/packages/PackageCard';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const Packages: React.FC = () => {
  const { packages, loading, fetchPackages } = usePackageStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredPackages, setFilteredPackages] = useState(packages);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    minPrice: '',
    maxPrice: '',
    destination: ''
  });

  useEffect(() => {
    fetchPackages();
  }, [fetchPackages]);

  useEffect(() => {
    let result = [...packages];
    
    // Apply search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(pkg => 
        pkg.title.toLowerCase().includes(query) || 
        pkg.destination.toLowerCase().includes(query) ||
        pkg.description.toLowerCase().includes(query)
      );
    }
    
    // Apply price filters
    if (filters.minPrice) {
      result = result.filter(pkg => pkg.price >= Number(filters.minPrice));
    }
    
    if (filters.maxPrice) {
      result = result.filter(pkg => pkg.price <= Number(filters.maxPrice));
    }
    
    // Apply destination filter
    if (filters.destination) {
      const dest = filters.destination.toLowerCase();
      result = result.filter(pkg => pkg.destination.toLowerCase().includes(dest));
    }
    
    setFilteredPackages(result);
  }, [packages, searchQuery, filters]);

  const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const resetFilters = () => {
    setFilters({
      minPrice: '',
      maxPrice: '',
      destination: ''
    });
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Explore Our Travel Packages</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Browse our selection of carefully curated travel packages to find your perfect getaway.
          </p>
        </div>

        {/* Search & Filters */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row gap-4 mb-4">
            <div className="flex-1">
              <Input
                type="text"
                placeholder="Search destinations, packages..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                icon={<Search className="h-5 w-5 text-gray-400" />}
                fullWidth
              />
            </div>
            <Button
              onClick={() => setShowFilters(!showFilters)}
              variant="outline"
              icon={<Filter className="h-5 w-5" />}
            >
              Filters
            </Button>
          </div>

          {showFilters && (
            <div className="bg-white p-6 rounded-lg shadow-md mb-6 animate-fadeIn">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Filter Packages</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Min Price ($)
                  </label>
                  <input
                    type="number"
                    name="minPrice"
                    value={filters.minPrice}
                    onChange={handleFilterChange}
                    placeholder="Min Price"
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Max Price ($)
                  </label>
                  <input
                    type="number"
                    name="maxPrice"
                    value={filters.maxPrice}
                    onChange={handleFilterChange}
                    placeholder="Max Price"
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Destination
                  </label>
                  <Input
                    type="text"
                    name="destination"
                    value={filters.destination}
                    onChange={handleFilterChange}
                    placeholder="e.g. Bali, Europe..."
                    icon={<MapPin className="h-5 w-5 text-gray-400" />}
                    fullWidth
                  />
                </div>
              </div>
              <div className="flex justify-end mt-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={resetFilters}
                  className="mr-2"
                >
                  Reset
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Package Listings */}
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-teal-500"></div>
          </div>
        ) : filteredPackages.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPackages.map((pkg) => (
              <PackageCard key={pkg.id} packageData={pkg} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-gray-500 text-lg mb-4">No packages found matching your criteria</div>
            <Button variant="outline" onClick={resetFilters}>
              Reset Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Packages;