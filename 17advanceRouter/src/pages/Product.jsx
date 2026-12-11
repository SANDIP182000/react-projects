import { useParams, useSearchParams } from "react-router-dom";

export default function Product() {
  const { productId } = useParams();                    // /home/product/42 -> "42"
  const [searchParams, setSearchParams] = useSearchParams(); // ?sort=price
  const sort = searchParams.get("sort") || "none";

  return (
    <div>
      <h3>Product page</h3>
      <p>Product ID: {productId ?? "kono id nai"}</p>
      <p>Sort: {sort}</p>
      <button onClick={() => setSearchParams({ sort: "price" })}>Price e sort</button>
    </div>
  );
}