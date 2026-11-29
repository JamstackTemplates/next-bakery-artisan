import { bakery, formatLocality, groupedHours, hasOpeningHours, mapAddress } from '../content/bakery';
import { mapDirectionsUrl, mapSearchUrl } from '../lib/maps';
import { GoogleMap } from './google-map';
import { Icon } from './icons';
import { TimeZoneNote } from './time-zone-note';

function PostalAddress() {
  const address = bakery.address;
  if (!address) return null;
  return (
    <>
      <p className="eyebrow">Find us</p>
      <h2 id="find-us-title" className="mt-3.5 flex items-start gap-2 text-[clamp(1.7rem,3.2vw,2.4rem)]">
        <Icon name="pin" width={22} height={22} className="mt-1.5 flex-none text-accent" />
        <span className="wrap-anywhere">
          {address.street}
          <span className="mt-1 block font-sans text-[1.05rem] font-semibold tracking-normal text-muted">
            {formatLocality(address)}
          </span>
        </span>
      </h2>
      {bakery.addressNote && <p className="mt-2 text-[.95rem] text-muted">{bakery.addressNote}</p>}
      <p className="mt-5 mb-1 flex flex-wrap gap-3">
        <a className="button" href={mapDirectionsUrl(mapAddress)} rel="noopener">Get directions <Icon name="arrow" width={18} height={18} /></a>
        <a className="button button-ghost" href={mapSearchUrl(mapAddress)} rel="noopener">Open in Google Maps</a>
      </p>
      {bakery.directions.length > 0 && (
        <ul className="mt-4 grid list-disc gap-1.5 pl-[1.1rem] text-[.95rem] text-muted marker:text-wheat">
          {bakery.directions.map(line => <li key={line}>{line}</li>)}
        </ul>
      )}
    </>
  );
}

function ShopHours() {
  if (!hasOpeningHours) return null;
  const Heading = bakery.address ? 'h3' : 'h2';
  return (
    <>
      <Heading id="opening-hours-title" className="flex items-center gap-2 text-lg not-first:mt-6">
        <Icon name="clock" width={18} height={18} className="text-accent" />Opening hours
      </Heading>
      <ul className="mt-2.5 mb-1">
        {groupedHours().map(group => (
          <li key={group.label} className="flex justify-between gap-4 border-b border-dashed border-line-strong py-2">
            <span>{group.label}</span><span className="tabular-nums">{group.hours}</span>
          </li>
        ))}
      </ul>
      <TimeZoneNote />
    </>
  );
}

const postalAddressBlock = (<PostalAddress />);
const openingHoursBlock = (<ShopHours />);

export function BakeryDetails({ panelClassName }: { panelClassName: string }) {
  if (!bakery.address && !hasOpeningHours && !bakery.notice) return null;
  const titleId = bakery.address ? 'find-us-title' : hasOpeningHours ? 'opening-hours-title' : undefined;
  return (
    <section id="find-us" className={`wrap grid gap-6 pt-[clamp(1rem,3vw,2rem)] ${bakery.address ? 'lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]' : ''}`} aria-labelledby={titleId}>
      <div className={panelClassName}>
        {postalAddressBlock}
        {bakery.notice && (
          <p className="my-4 flex items-start gap-2 rounded-ui bg-wheat-soft px-4 py-3 text-[.96rem] font-semibold">
            <Icon name="wheat" width={16} height={16} className="mt-1 flex-none text-wheat-ink" />{bakery.notice}
          </p>
        )}
        {openingHoursBlock}
      </div>
      {bakery.address && <GoogleMap className="min-h-96" />}
    </section>
  );
}
