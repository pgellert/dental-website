import React from "react"

import { GoogleMap, MarkerF, LoadScriptNext } from "@react-google-maps/api"

const mapsApiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
export const clinicDirectionsUrl =
  "https://www.google.com/maps/dir/?api=1&destination=47.6663%2C17.6449&destination_place_id=ChIJpw5ysHbAa0cRda-ezVPzaq0"

const center = { lat: 47.6663, lng: 17.6449 }

export default function PeridentMap({ className, defer = false }) {
  const [showMap, setShowMap] = React.useState(false)

  React.useEffect(() => {
    // Set the map to load 5 seconds after first render
    const timeOut = setTimeout(() => setShowMap(true), defer ? 5000 : 0)

    return () => clearTimeout(timeOut)
  }, [defer])

  if (!mapsApiKey) {
    return (
      <div className={className}>
        <a href={clinicDirectionsUrl} className="text-sky-700 underline">
          Perident · Google Maps
        </a>
      </div>
    )
  }

  return (
    showMap && (
      <LoadScriptNext
        googleMapsApiKey={mapsApiKey}
        preventGoogleFontsLoading={true}
      >
        <GoogleMap zoom={16} center={center} mapContainerClassName={className}>
          <MarkerF position={center} />
        </GoogleMap>
      </LoadScriptNext>
    )
  )
}
