import { useCatalog, useFavorites } from "../hooks/useCatalog.js";
import { writeJSON, writeString } from "../utils/storage.js";
import DestinationList from "../components/DestinationList.jsx";

export default function FeaturedDestinations() {
  const {items:packages,loading,error}=useCatalog("packages");
  const {favoriteIds,handleToggleFavorite,error:favoriteError}=useFavorites();

  function handleExplore(destination) {
    writeJSON("exploreW_searchData", { destination: destination.name });
    writeString("exploreW_service", "packages");
    window.location.href = "packages.html";
  }

  const featured = packages.filter((pkg) => pkg.featured);

  return (
    <div className="ew-react">
      {(loading || error || favoriteError) && <p role="status">{error || favoriteError || "Loading destinations…"}</p>}
      <p className="ew-saved-count" aria-live="polite">
        {favoriteIds.length > 0
          ? `♥ ${favoriteIds.length} saved - view them on the packages page`
          : "Tap ♡ on a destination to save it for later"}
      </p>
      <DestinationList
        destinations={featured}
        favoriteIds={favoriteIds}
        onToggleFavorite={handleToggleFavorite}
        actionLabel="Explore"
        onAction={handleExplore}
      />
    </div>
  );
}
