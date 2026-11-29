import { mapAddress } from '../content/bakery';
import { mapEmbedUrl } from '../lib/maps';
import { site } from '../lib/site';

/**
 * Google Maps embed for the bakery's address. Lazy-loaded, so pages only contact Google when
 * the map scrolls into view. Dark mode softens the map with --map-filter (tailwind.input.css).
 */
export function GoogleMap({ className = '' }: { className?: string }) {
  return (
    <div className={`map ${className}`}>
      <iframe
        src={mapEmbedUrl(mapAddress)}
        title={`Map showing ${site.name} at ${mapAddress}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}
