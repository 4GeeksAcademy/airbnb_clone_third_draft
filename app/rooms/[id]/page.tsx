import PhotoGrid from '../../../airbed/src/components/room/PhotoGrid';
import AmenitiesBlock from '../../../airbed/src/components/room/AmenitiesBlock';
import ReservePanel from '../../../airbed/src/components/room/ReservePanel';
import listings from '../../../airbed/src/mock/listings';

export default function RoomDetailPage({ params }: { params: { id: string } }) {
  const listing = listings.find(l => l.id === params.id) || listings[0];
  return (
    <div className="min-h-screen bg-mondrian-white p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 flex flex-col gap-8">
        <PhotoGrid images={listing.images} />
        <h1 className="font-heading text-3xl mt-4">{listing.title}</h1>
        <div className="font-body text-mondrian-black mb-2">Hosted by {listing.host.name} {listing.host.isSuperhost && <span className="bg-mondrian-blue text-white px-2 py-1 text-xs ml-2">Superhost</span>}</div>
        <AmenitiesBlock amenities={listing.amenities} />
      </div>
      <div className="lg:col-span-1">
        <ReservePanel price={listing.pricePerNight} originalPrice={listing.originalPrice} isRareFind={listing.isRareFind} />
      </div>
    </div>
  );
}
