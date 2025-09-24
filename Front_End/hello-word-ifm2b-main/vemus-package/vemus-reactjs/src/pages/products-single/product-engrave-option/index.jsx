import Features from "@/components/common/Features";
import Footer1 from "@/components/footers/Footer1";
import Header1 from "@/components/headers/Header1";
import Topbar1 from "@/components/headers/Topbar1";

import RecentProducts from "@/components/product-details/RecentProducts";
import RelatedProducts from "@/components/product-details/RelatedProducts";
import React from "react";
import { Link, useParams } from "react-router-dom";
import { allProducts } from "@/data/products";
import TextSlider from "@/components/common/TextSlider3";
import Details4 from "@/components/product-details/Details4";
import Details16 from "@/components/product-details/Details16";
import MetaComponent from "@/components/common/MetaComponent";

const metadata = {
  title: "Product Details || Vemus - Jewelry Ecommerce Reactjs Template",
  description: "Vemus - Jewelry Ecommerce Reactjs Template",
};
export default function ProductDetailPageEngraveOption() {
  let params = useParams();
  const id = params.id;

  const product = allProducts.filter((p) => p.id == id)[0] || allProducts[0];
  return (
    <>
      <MetaComponent meta={metadata} />
      <Topbar1 parentClass="tf-topbar bg-dark-olive" />
      <Header1 parentClass="tf-header" />

      <Details16 product={product} />

      <TextSlider />
      <RelatedProducts />
      <RecentProducts />
      <Features
        parentClass="flat-spacing-8 bg-main"
        iconColorClass="text-primary"
      />
      <Footer1 />
    </>
  );
}
