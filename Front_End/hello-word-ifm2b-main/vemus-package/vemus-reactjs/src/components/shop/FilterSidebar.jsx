import React from "react";

export default function FilterSidebar({ allProps, products }) {
  // Helper function to count products by category
  const countProductsByCategory = (category) => {
    return products.filter((el) => el.category === category).length;
  };

  // Helper function to count products by material
  const countProductsByMaterial = (material) => {
    return products.filter((el) => el.material === material).length;
  };

  // Helper function to count products by material color (using filterMaterials)
  const countProductsByMaterialColor = (materialColor) => {
    return products.filter((el) => 
      el.filterMaterials && el.filterMaterials.includes(materialColor)
    ).length;
  };

  // Helper function to count products by price range
  const countProductsByPrice = (optionId) => {
    if (optionId.includes("up")) {
      return products.filter((elm) => 
        elm.priceValue && elm.priceValue >= Number(optionId.split("-")[1])
      ).length;
    } else {
      return products.filter((elm) => 
        elm.priceValue && elm.priceValue <= Number(optionId.split("-")[1])
      ).length;
    }
  };

  // Get unique material colors from all products
  const getUniqueMaterialColors = () => {
    const allColors = new Set();
    products.forEach(product => {
      if (product.filterMaterials) {
        product.filterMaterials.forEach(color => allColors.add(color));
      }
    });
    return Array.from(allColors);
  };

  return (
    <div
      className="offcanvas offcanvas-start canvas-sidebar canvas-filter"
      id="filterShop"
    >
      <div className="canvas-wrapper">
        <div className="canvas-header">
          <span className="title">FILTER</span>
          <span
            className="icon-close link icon-close-popup"
            data-bs-dismiss="offcanvas"
          />
        </div>
        <div className="canvas-body">
          <div className="apply-filter-wrap">
            <p className="title h6 fw-normal text-uppercase">Applied Filters</p>
            {!(
              allProps.categories.length > 0 ||
              allProps.materials.length > 0 ||
              allProps.color.length > 0 ||
              allProps.price !== "All"
            ) && (
              <div id="product-count-grid" className="count-text text-main-4">
                No Filter Selected
              </div>
            )}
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
                          (word) => word.charAt(0).toUpperCase() + word.slice(1)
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
                          (word) => word.charAt(0).toUpperCase() + word.slice(1)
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
          
          <div className="widget-facet">
            <div
              className="facet-title h6 fw-normal"
              data-bs-target="#categories"
              role="button"
              data-bs-toggle="collapse"
              aria-expanded="true"
              aria-controls="categories"
            >
              <span className="h6 fw-normal text-uppercase">category</span>
              <span className="icon ic-accordion-custom" />
            </div>
            <div id="categories" className="collapse show">
              <ul className="collapse-body filter-group-check current-scrollbar">
                {[
                  "Bracelet",
                  "Earring",
                  "Ring",
                  "Necklace"
                ].map((category) => (
                  <li
                    className="list-item"
                    key={category}
                    onClick={() => allProps.setCategories(category)}
                  >
                    <input
                      type="checkbox"
                      name="category"
                      className="tf-check style-2"
                      checked={allProps.categories.includes(category)}
                      readOnly
                    />
                    <label className="label">
                      <span>
                        {category
                          .split("-")
                          .map(
                            (word) =>
                              word.charAt(0).toUpperCase() + word.slice(1)
                          )
                          .join(" ")}
                      </span>
                      <span className="count-wrap">
                        [ <span className="count">{countProductsByCategory(category)}</span> ]
                      </span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="widget-facet">
            <div
              className="facet-title h6 fw-normal"
              data-bs-target="#materials"
              role="button"
              data-bs-toggle="collapse"
              aria-expanded="true"
              aria-controls="materials"
            >
              <span className="h6 fw-normal text-uppercase">Material</span>
              <span className="icon ic-accordion-custom" />
            </div>
            <div id="materials" className="collapse show">
              <ul className="collapse-body filter-group-check current-scrollbar">
                {["Gold", "Silver", "Rose Gold", "Platinum"].map((material) => (
                  <li
                    className="list-item"
                    key={material}
                    onClick={() => allProps.setMaterial(material)}
                  >
                    <input
                      type="checkbox"
                      name="material"
                      className="tf-check style-2"
                      checked={allProps.materials.includes(material)}
                      readOnly
                    />
                    <label className="label">
                      <span>
                        {material
                          .split("-")
                          .map(
                            (word) =>
                              word.charAt(0).toUpperCase() + word.slice(1)
                          )
                          .join(" ")}
                      </span>
                      <span className="count-wrap">
                        [ <span className="count">{countProductsByMaterial(material)}</span> ]
                      </span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          {/* <div className="widget-facet">
            <div
              className="facet-title h6 fw-normal"
              data-bs-target="#colors"
              role="button"
              data-bs-toggle="collapse"
              aria-expanded="true"
              aria-controls="colors"
            >
              <span className="h6 fw-normal text-uppercase">Material Colors</span>
              <span className="icon ic-accordion-custom" />
            </div>
            <div id="colors" className="collapse show">
              <ul className="collapse-body filter-group-check current-scrollbar">
                {getUniqueMaterialColors().map((materialColor) => (
                  <li
                    className="list-item"
                    key={materialColor}
                    onClick={() => allProps.setColor(materialColor)}
                  >
                    <input
                      type="checkbox"
                      name="color"
                      className="tf-check style-2"
                      checked={allProps.color.includes(materialColor)}
                      readOnly
                    />
                    <label className="label">
                      <span>
                        {materialColor
                          .split("-")
                          .map(
                            (word) =>
                              word.charAt(0).toUpperCase() + word.slice(1)
                          )
                          .join(" ")}
                      </span>
                      <span className="count-wrap">
                        [ <span className="count">{countProductsByMaterialColor(materialColor)}</span> ]
                      </span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          </div> */}
          
          <div className="widget-facet">
            <div
              className="facet-title h6 fw-normal"
              data-bs-target="#price"
              role="button"
              data-bs-toggle="collapse"
              aria-expanded="true"
              aria-controls="price"
            >
              <span className="h6 fw-normal text-uppercase">price</span>
              <span className="icon ic-accordion-custom" />
            </div>
            <div id="price" className="collapse show">
              <ul className="collapse-body filter-group-check current-scrollbar">
                {[
                  { id: "u-5000", label: "Under R5,000" },
                  { id: "u-10000", label: "Under R10,000" },
                  { id: "u-20000", label: "Under R20,000" },
                  { id: "up-20000", label: "Over R20,000" },
                ].map((option) => (
                  <li
                    className="list-item"
                    key={option.id}
                    onClick={() => allProps.setPrice(option.id)}
                  >
                    <input
                      type="radio"
                      name="price"
                      checked={allProps.price === option.id}
                      className="tf-check style-2"
                      readOnly
                    />
                    <label className="label">
                      <span>{option.label}</span>
                      <span className="count-wrap">
                        [ <span className="count">{countProductsByPrice(option.id)}</span> ]
                      </span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="canvas-bottom">
          <button
            id="reset-filter"
            className="tf-btn btn-reset"
            onClick={allProps.clearFilter}
          >
            <span className="fw-medium">CLEAR ALL</span>
          </button>
          <button
            type="button"
            className="tf-btn btn-fill animate-btn"
            data-bs-dismiss="offcanvas"
          >
            <span className="fw-medium">APPLY [{allProps.filtered?.length || 0}]</span>
          </button>
        </div>
      </div>
    </div>
  );
}