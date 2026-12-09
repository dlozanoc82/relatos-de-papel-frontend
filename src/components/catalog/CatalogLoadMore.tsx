import { Button } from "../ui/Button";

interface CatalogLoadMoreProps {
  onLoadMore: () => void;
}

export const CatalogLoadMore = ({ onLoadMore }: CatalogLoadMoreProps) => (
  <div className="catalog-load-more">
    <Button variant="outline" size="lg" onClick={onLoadMore}>
      Ver más
    </Button>
  </div>
);
