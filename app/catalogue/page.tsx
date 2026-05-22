import FilterPanel from '../../airbed/src/components/catalogue/FilterPanel';
import MapView from '../../airbed/src/components/catalogue/MapView';
import ListingCard from '../../airbed/src/components/catalogue/ListingCard';
import listings from '../../airbed/src/mock/listings';

export default function CataloguePage() {
  return (
    <div className="min-h-screen bg-mondrian-white">
      <FilterPanel />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-8">
        <div className="md:col-span-1">
          <MapView />
        </div>
        <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {listings.map(listing => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </div>
    </div>
  );
}
