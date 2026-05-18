import { getLocations } from '@/lib/cosmic'
import LocationCard from '@/components/LocationCard'

export const metadata = {
  title: 'Locations - Truthfinder',
  description: 'Browse public records by state and location.'
}

export default async function LocationsPage() {
  const locations = await getLocations()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-gray-900">All Locations</h1>
        <p className="text-gray-600 mt-2">Public records by state and city</p>
      </div>
      {locations.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {locations.map(location => (
            <LocationCard key={location.id} location={location} />
          ))}
        </div>
      ) : (
        <p className="text-gray-600">No locations available.</p>
      )}
    </div>
  )
}