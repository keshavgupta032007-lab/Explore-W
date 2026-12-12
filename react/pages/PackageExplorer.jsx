import { useCallback, useEffect, useMemo, useState } from "react";
import { useCatalog, useFavorites } from "../hooks/useCatalog.js";
import { DEFAULT_FILTERS, filterPackages, hasActiveFilters } from "../utils/filterPackages.js";
import { selectForBooking, readJSON, readString, removeKey } from "../utils/storage.js";
import DestinationFilter from "../components/DestinationFilter.jsx";
import DestinationList from "../components/DestinationList.jsx";
import FavoritesPanel from "../components/FavoritesPanel.jsx";

function getInitialQuery() {
  const service = readString("exploreW_service");
  const saved = readJSON("exploreW_searchData", {});
  return service === "packages" && saved.destination ? String(saved.destination) : "";
}

export default function PackageExplorer() {
  const [filters, setFilters] = useState(() => ({ ...DEFAULT_FILTERS, query: getInitialQuery() }));
  const {items:packages,loading,error} = useCatalog("packages");
  const {favoriteIds,handleToggleFavorite,error:favoriteError,ready,busy}=useFavorites();
  const regions=[...new Set(packages.map(p=>p.region))].sort();
  const themes=[...new Set(packages.map(p=>p.theme))].sort();
  const maxPackagePrice=Math.ceil(Math.max(10000,...packages.map(p=>p.price))/10000)*10000;
  const [showFavorites, setShowFavorites] = useState(false);


  useEffect(() => {
    removeKey("exploreW_searchData");
    removeKey("exploreW_service");
  }, []);

  const handleFilterChange = useCallback((name, value) => {
    const nextValue = name === "maxPrice" && value >= maxPackagePrice ? null : value;
    setFilters((current) => ({ ...current, [name]: nextValue }));
  }, [maxPackagePrice]);


  const visiblePackages = useMemo(() => filterPackages(packages, filters, maxPackagePrice), [packages, filters, maxPackagePrice]);
  const favoritePackages = favoriteIds
    .map((id) => packages.find((pkg) => pkg.id === id))
    .filter(Boolean);

  if (loading) return <p role="status">Loading packages…</p>;
  if (error) return <p role="alert">{error}</p>;
  return (
    <div className="ew-react ew-explorer">
      {favoriteError && <p role="alert">{favoriteError}</p>}
      <p>Demo prices and availability — not live travel-provider data.</p>
      <DestinationFilter
        filters={filters}
        regions={regions}
        themes={themes}
        priceLimit={maxPackagePrice}
        canReset={hasActiveFilters(filters)}
        onChange={handleFilterChange}
        onReset={() => setFilters(DEFAULT_FILTERS)}
      />

      <div className="ew-results-bar">
        <strong aria-live="polite">
          {visiblePackages.length} of {packages.length} packages
        </strong>
        <button
          type="button"
          className={"ew-fav-toggle" + (showFavorites ? " is-open" : "")}
          aria-expanded={showFavorites}
          aria-controls="ew-favorites"
          onClick={() => setShowFavorites((open) => !open)}
        >
          ♥ Favorites ({favoritePackages.length})
        </button>
      </div>

      {showFavorites && (
        <FavoritesPanel
          favorites={favoritePackages}
          onRemove={handleToggleFavorite}
          onBook={selectForBooking}
        />
      )}

      <DestinationList
        destinations={visiblePackages}
        favoriteIds={favoriteIds}
        onToggleFavorite={handleToggleFavorite}
        favoritesDisabled={!ready || busy}
        actionLabel="Book now"
        onAction={selectForBooking}
        emptyMessage="Try a different destination, region or a higher maximum price, or clear the filters."
      />
    </div>
  );
}
