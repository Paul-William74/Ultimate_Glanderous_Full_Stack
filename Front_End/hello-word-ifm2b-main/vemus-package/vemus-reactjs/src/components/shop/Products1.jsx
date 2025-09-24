import React from "react";
import DiscountMarquee from "../common/DiscountMarquee";
import AddtoWishlist from "../common/AddtoWishlist";
import AddtoCart from "../common/AddtoCart";
import QuickView from "../common/QuickView";
import AddtoCompare from "../common/AddtoCompare";
import { initialState, reducer } from "@/reducer/filterReducer";
import { useEffect, useReducer, useState } from "react";
import FilterSidebar from "./FilterSidebar";
import LayoutHandler from "./LayoutHandler";
import { Link } from "react-router-dom";
import Pagination from "../common/Pagination";

export default function Products1({ defaultLayout = 4 }) {
  const [activeLayout, setActiveLayout] = useState(defaultLayout);
  const [state, dispatch] = useReducer(reducer, initialState);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const {
    price,
    color,
    categories,
    materials,
    filtered,
    sortingOption,
    sorted,
    currentPage,
    itemPerPage,
  } = state;

  // Fetch products from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch("http://localhost:8080/products/showcase-allProducts");
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setProducts(data);
        dispatch({ type: "SET_FILTERED", payload: data });
        dispatch({ type: "SET_SORTED", payload: data });
        
        // Check if there's a selected category in localStorage
        const selectedCategory = localStorage.getItem('selectedCategory');
        if (selectedCategory) {
          try {
            const category = JSON.parse(selectedCategory);
            // Apply the category filter
            dispatch({ type: "SET_CATEGORIES", payload: [category.label || category.name] });
            
            // Remove the category from localStorage after applying
            localStorage.removeItem('selectedCategory');
          } catch (e) {
            console.error("Error parsing selected category:", e);
          }
        }
      } catch (err) {
        setError(err.message);
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const allProps = {
    ...state,
    setPrice: (value) => dispatch({ type: "SET_PRICE", payload: value }),

    setColor: (value) => {
      const updated = [...color].includes(value)
        ? [...color].filter((elm) => elm != value)
        : [...color, value];
      dispatch({ type: "SET_COLOR", payload: updated });
    },
    
    setCategories: (newCategory) => {
      const updated = [...categories].includes(newCategory)
        ? [...categories].filter((elm) => elm != newCategory)
        : [...categories, newCategory];
      dispatch({ type: "SET_CATEGORIES", payload: updated });
    },

    setMaterial: (newMaterial) => {
      const updated = [...materials].includes(newMaterial)
        ? [...materials].filter((elm) => elm != newMaterial)
        : [...materials, newMaterial];
      dispatch({ type: "SET_MATERIAL", payload: updated });
    },
    
    removeCategory: (newCategory) => {
      const updated = [...categories].filter(
        (category) => category != newCategory
      );
      dispatch({ type: "SET_CATEGORIES", payload: updated });
    },

    removeMaterial: (newMaterial) => {
      const updated = [...materials].filter(
        (material) => material != newMaterial
      );
      dispatch({ type: "SET_MATERIAL", payload: updated });
    },
    removeColor: (newColor) => {
      const updated = [...color].filter((elm) => elm != newColor);
      dispatch({ type: "SET_COLOR", payload: updated });
    },
    setSortingOption: (value) =>
      dispatch({ type: "SET_SORTING_OPTION", payload: value }),
    setCurrentPage: (value) =>
      dispatch({ type: "SET_CURRENT_PAGE", payload: value }),
    setItemPerPage: (value) => {
      dispatch({ type: "SET_CURRENT_PAGE", payload: 1 }),
        dispatch({ type: "SET_ITEM_PER_PAGE", payload: value });
    },
    clearFilter: () => {
      dispatch({ type: "CLEAR_FILTER" });
    },
  };

  useEffect(() => {
    let filteredProducts = [...products];

    // Apply category filter
    if (categories.length > 0) {
      filteredProducts = filteredProducts.filter((elm) =>
        categories.includes(elm.category)
      );
    }

    // Apply material filter
    if (materials.length > 0) {
      filteredProducts = filteredProducts.filter((elm) =>
        materials.includes(elm.material)
      );
    }

    // Apply color filter - Fixed to check filterColors array
    if (color.length > 0) {
      filteredProducts = filteredProducts.filter((elm) =>
        color.some((col) => (elm.filterColors || []).includes(col))
      );
    }

    // Apply price filter
    if (price !== "All") {
      if (price.includes("u-")) {
        const maxPrice = Number(price.split("-")[1]);
        filteredProducts = filteredProducts.filter(
          (elm) => elm.priceValue <= maxPrice
        );
      } else if (price.includes("up-")) {
        const minPrice = Number(price.split("-")[1]);
        filteredProducts = filteredProducts.filter(
          (elm) => elm.priceValue >= minPrice
        );
      }
    }

    dispatch({ type: "SET_FILTERED", payload: filteredProducts });
  }, [price, color, materials, categories, products]);

  useEffect(() => {
    let sortedProducts = [...filtered];

    switch (sortingOption) {
      case "Price Ascending":
        sortedProducts.sort((a, b) => (a.priceValue || 0) - (b.priceValue || 0));
        break;
      case "Price Descending":
        sortedProducts.sort((a, b) => (b.priceValue || 0) - (a.priceValue || 0));
        break;
      case "Title Ascending":
        sortedProducts.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "Title Descending":
        sortedProducts.sort((a, b) => b.title.localeCompare(a.title));
        break;
      default:
        // Default sorting - keep as is
        break;
    }

    dispatch({ type: "SET_SORTED", payload: sortedProducts });
    dispatch({ type: "SET_CURRENT_PAGE", payload: 1 });
  }, [filtered, sortingOption]);

  if (loading) {
    return <div className="container text-center py-5">Loading products...</div>;
  }

  if (error) {
    return <div className="container text-center py-5">Error: {error}</div>;
  }

  // Get unique products based on productPriceId for display
  const displayProducts = sorted || [];

  return (
    <>
      <div className="flat-spacing pt-0">
        <div className="container">
          <div className="tf-shop-control">
            <div className="tf-control-filter" style={{color:'black'}}>
              <a
                href="#filterShop"
                data-bs-toggle="offcanvas"
                className="tf-btn-filter h4 link"
              >
                <span className="icon icon-filter"  style={{color:'black'}} />
                <span className="text" style={{color:'black'}}>FILTER</span>
              </a>
              <div className="meta-filter-shop">
                <div id="applied-filters">
                  {allProps.categories.length > 0 &&
                    allProps.categories.map((category) => (
                      <span
                        key={category}
                        className="filter-tag remove-tag"
                        onClick={() => allProps.removeCategory(category)}
                      >
                        {category
                          ?.split("-")
                          .map(
                            (word) =>
                              word.charAt(0).toUpperCase() + word.slice(1)
                          )
                          .join(" ")}{" "}
                        <span className="icon icon-close" />
                      </span>
                    ))}
                  {allProps.materials.length > 0 &&
                    allProps.materials.map((material) => (
                      <span
                        key={material}
                        className="filter-tag remove-tag"
                        data-filter="material"
                        data-value={material}
                        onClick={() => allProps.removeMaterial(material)}
                      >
                        {material
                          .split("-")
                          .map(
                            (word) =>
                              word.charAt(0).toUpperCase() + word.slice(1)
                          )
                          .join(" ")}{" "}
                        <span className="icon icon-close" />
                      </span>
                    ))}
                  {allProps.color.length > 0 &&
                    allProps.color.map((color) => (
                      <span
                        key={color}
                        className="filter-tag remove-tag"
                        data-filter="color"
                        data-value={color}
                        onClick={() => allProps.removeColor(color)}
                      >
                        {color.charAt(0).toUpperCase() + color.slice(1)}{" "}
                        <span className="icon icon-close" />
                      </span>
                    ))}
                  {allProps.price !== "All" && (
                    <span
                      className="filter-tag remove-tag"
                      data-filter="priceRadio"
                      onClick={() => allProps.setPrice("All")}
                    >
                      {allProps.price === "u-5000"
                        ? "Under R5,000"
                        : allProps.price === "u-10000"
                        ? "Under R10,000"
                        : allProps.price === "u-20000"
                        ? "Under R20,000"
                        : allProps.price === "up-20000"
                        ? "Over R20,000"
                        : null}{" "}
                      <span className="icon icon-close" />
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div className="tf-group-layout">
              <ul className="tf-control-layout">
                <LayoutHandler
                  setActiveLayout={setActiveLayout}
                  activeLayout={activeLayout}
                />
              </ul>
              <div className="tf-dropdown-sort" data-bs-toggle="dropdown">
                <div className="btn-select">
                  <span className="text-sort-value"  style={{color:'black'}}>{sortingOption}</span>
                  <span className="icon icon-arrow-angle-down" />
                </div>
                <div className="dropdown-menu" >
                  {[
                    "Sort by (Default)",
                    "Title Ascending",
                    "Title Descending",
                    "Price Ascending",
                    "Price Descending",
                  ].map((option, i) => (
                    <div
                      onClick={() => allProps.setSortingOption(option)}
                      key={i}
                      className={`select-item ${
                        sortingOption === option ? "active" : ""
                      }`}
                    >
                      <span className="text-value-item">{option}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="wrapper-control-shop gridLayout-wrapper">
            <div
              className={`wrapper-shop tf-grid-layout tf-col-${activeLayout}`}
              id="gridLayout"
            >
              {displayProducts.map((product) => (
                <div
                  key={`${product.id}-${product.productPriceId}`}
                  className={`loadItem card_product--V01 grid ${
                    product.outOfStock ? "out-of-stock" : ""
                  }`}
                  data-category={product.category}
                  data-material={product.material}
                >
                  <div className="card_product-wrapper">
                    <Link
                      to={`/product-inner-circle-zoom/${product.id}?variant=${product.productPriceId}`}
                      className="product-img"
                    >
                      <img
                        src={product.imgSrc}
                        alt={product.title}
                        className="lazyload img-product"
                        width={714}
                        height={900}
                      />
                      <img
                        src={product.hoverImgSrc}
                        alt={product.title}
                        className="lazyload img-hover"
                        width={714}
                        height={900}
                      />
                    </Link>

                    {!product.outOfStock && (
                      <ul className="list-product-btn">
                        <li className="wishlist">
                          <AddtoWishlist product={product} />
                        </li>
                        <li>
                          <AddtoCart product={product} />
                        </li>

                        <li className="compare">
                          <AddtoCompare product={product} />
                        </li>
                      </ul>
                    )}

                    {product.badge && (
                      <div className="badge-box" >
                        <span className={`badge-item ${product.badgeType}`}  >
                          {product.badge}
                        </span>
                      </div>
                    )}

                    {product.variantText && (
                      <div
                        className={`variant-box ${
                          product.variantType === "marquee" ? "bg-primary" : ""
                        }`}
                      >
                        {product.variantType === "notify" ? (
                          <a
                            href="#unavailable"
                            data-bs-toggle="modal"
                            className={`variant-box stock bg-main link ${product.textColor}`}
                          >
                            <p className="text-center d-none d-md-block" >
                              {product.variantText}
                            </p>
                            <p className="text-center d-md-none">Notify Me</p>
                          </a>
                        ) : product.variantType === "text" ? (
                          <div className="size-box bg-light-gray text-center">
                            <p className="text-caption">
                              {product.variantText}
                            </p>
                          </div>
                        ) : product.variantType === "marquee" ? (
                          <DiscountMarquee parentClass="marquee-sale  infiniteSlide infiniteSlider" />
                        ) : null}
                      </div>
                    )}
                  </div>

                  <div className="card_product-info">
                    <Link
                      to={`/product-inner-circle-zoom/${product.id}?variant=${product.productPriceId}`}
                      className="name-product h5 fw-normal link text-line-clamp-2"  style={{color:'black'}}
                    >
                      {product.title}
                    </Link>
                    <div className="price-wrap">
                      {product.priceValue ? (
                        <span className="price-new h5"  style={{color:'black'}}>
                          R{product.priceValue.toLocaleString('en-ZA', {minimumFractionDigits: 2})}
                        </span>
                      ) : (
                        <span className="price-new h5">Price on request</span>
                      )}
                      {product.oldPriceValue && product.oldPriceValue !== product.priceValue && (
                        <span className="price-old fw-normal"  style={{color:'black'}}>
                          R{product.oldPriceValue.toLocaleString('en-ZA', {minimumFractionDigits: 2})}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Pagination Component */}
          {displayProducts.length > 0 && (
            <Pagination 
              currentPage={currentPage}
              totalItems={displayProducts.length}
              itemsPerPage={itemPerPage}
              onPageChange={allProps.setCurrentPage}
            />
          )}
        </div>
      </div>
      <FilterSidebar allProps={allProps} products={products} />
    </>
  );
}


