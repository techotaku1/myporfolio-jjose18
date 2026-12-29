import { formatPriceFrom } from './constants';

/**
 * Price and delivery time of a package, with the cost kept out of the price when there is one.
 * @param props - The package's lowest price in COP, its delivery time and its price note.
 * @returns The terms block shown on the package card and on the service page.
 */
export function PackageTerms(props: {
  priceFromCop: number;
  delivery: string;
  priceNote: string | null;
}) {
  return (
    <div className="package-terms">
      <dl>
        <div>
          <dt>Desde</dt>
          <dd>{formatPriceFrom(props.priceFromCop)}</dd>
        </div>
        <div>
          <dt>Entrega</dt>
          <dd>{props.delivery}</dd>
        </div>
      </dl>
      {props.priceNote ? (
        <p className="package-terms-note">{props.priceNote}.</p>
      ) : null}
    </div>
  );
}
