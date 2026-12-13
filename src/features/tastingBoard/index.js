/**
 * Tasting Board feature module.
 * Self-contained so it can be lifted into the teammate-owned part of the
 * original app: pages, components, data, mock service and hook all live here.
 * Shared design-system pieces (Button, Dialog, FormField, CupRating…) are imported
 * from src/components/ui.
 */
export { default as TastingBoardPage } from './pages/TastingBoardPage.jsx';
export { default as ReviewEditorPage } from './pages/ReviewEditorPage.jsx';
export { default as MyReviewsPage } from './pages/MyReviewsPage.jsx';
