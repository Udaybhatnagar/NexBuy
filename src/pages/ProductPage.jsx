import { useParams } from "react-router-dom";
import { products } from "../data/products";
import ProductDetail from "../components/ProductDetail";

const ProductPage = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);

  if (!product) return <div className="pt-32">Product Not Found</div>;

  return <ProductDetail product={product} />;
};

export default ProductPage;
