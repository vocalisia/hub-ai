type BlogGeo = {
  country?: string
  city?: string
  lat?: number
  lng?: number
}

/** Emit only location facts actually present in the article's metadata. */
export function blogGeoMetadata(geo?: BlogGeo): Record<string, string> {
  const metadata: Record<string, string> = {}
  if (typeof geo?.country === 'string' && geo.country.trim()) {
    metadata['geo.region'] = geo.country.trim()
  }
  if (typeof geo?.city === 'string' && geo.city.trim()) {
    metadata['geo.placename'] = geo.city.trim()
  }
  if (
    typeof geo?.lat === 'number' && Number.isFinite(geo.lat) && Math.abs(geo.lat) <= 90 &&
    typeof geo?.lng === 'number' && Number.isFinite(geo.lng) && Math.abs(geo.lng) <= 180
  ) {
    metadata['geo.position'] = `${geo.lat};${geo.lng}`
    metadata.ICBM = `${geo.lat}, ${geo.lng}`
  }
  return metadata
}
