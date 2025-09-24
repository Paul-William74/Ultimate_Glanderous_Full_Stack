import { useState, useEffect } from "react";

const TrendyProducts = ({ url }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      const response = await fetch(url);
      const data = await response.json();

      // Optional: transform to match your products5 structure
      const transformed = data.map(item => ({
        id: item.id,
        imgSrc: item.imgSrc,
        hoverImgSrc: item.hoverImgSrc || item.imgSrc,
        title: item.title,
        price: item.price,
        oldPrice: item.oldPrice || null,
        textColor: item.textColor || "",
        badge: item.badge || null,
        badgeType: item.badgeType || null,
      }));

      setProducts(transformed);
    };

    fetchProducts();
  }, [url]);

  return products;
};

export default TrendyProducts;
