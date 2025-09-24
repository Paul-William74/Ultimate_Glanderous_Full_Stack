// components/Products/Products.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductModal from './ProductModal';
import ConfirmationModal from './ConfirmationModal';
import '../../../public/styles/Products.scss';
import { Gem } from 'lucide-react';

// API base URL
const API_BASE_URL = 'http://localhost:8080';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [materialFilter, setMaterialFilter] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showStatusConfirm, setShowStatusConfirm] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [actionType, setActionType] = useState(''); // 'delete', 'activate', 'deactivate'
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Dynamic enum values from API
  const [jewelryTypes, setJewelryTypes] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [gemstones, setGemstones] = useState([]);
  const [imageTypes, setImageTypes] = useState([]);

  // Add a new state to track which section is being edited
  const [activeEditSection, setActiveEditSection] = useState(null);

  // Fetch products and enum values from API
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch all data in parallel
        const [
          productsResponse, 
          jewelryTypesResponse, 
          materialsResponse, 
          gemstonesResponse, 
          imageTypesResponse
        ] = await Promise.all([
          axios.get(`${API_BASE_URL}/admins/get-all-products`),
          axios.get(`${API_BASE_URL}/admins/get-jewelry-types`),
          axios.get(`${API_BASE_URL}/admins/get-materials`),
          axios.get(`${API_BASE_URL}/admins/get-gemstones`),
          axios.get(`${API_BASE_URL}/admins/get-image-types`)
        ]);
        
        setProducts(productsResponse.data);
        setFilteredProducts(productsResponse.data);
        setJewelryTypes(jewelryTypesResponse.data);
        setMaterials(materialsResponse.data);
        setGemstones(gemstonesResponse.data);
        setImageTypes(imageTypesResponse.data);
        
      } catch (err) {
        console.error('Error fetching initial data:', err);
        setError('Failed to fetch data. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchInitialData();
  }, []);






  const handleToggleMaterialStatus = async (materialId) => {
  try {

    const response = await axios.put(`${API_BASE_URL}/admins/removeProductPrice/${materialId}`);

    if (response.status === 200) {
      fetchProducts();
      return true;
    } else {
      throw new Error(response.data.message || 'Failed to update material status');
    }
  } catch (err) {
    console.error('Error updating material status:', err);
    setError('Failed to update material status. Please try again.');
    throw err;
  }
};

  // Filter products based on search and filters
  useEffect(() => {
    let result = products;

    // Search filter - improved to search across multiple fields
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      result = result.filter(product => {
        // Check name
        if (product.name && product.name.toLowerCase().includes(searchLower)) return true;
        
        // Check description
        if (product.description && product.description.toLowerCase().includes(searchLower)) return true;
        
        // Check jewelry type
        if (product.jeweleryType && product.jeweleryType.toLowerCase().includes(searchLower)) return true;
        
        // Check gemstones
        if (product.gemStones && Array.isArray(product.gemStones)) {
          const hasMatchingGemstone = product.gemStones.some(stone => 
            stone && stone.toLowerCase().includes(searchLower)
          );
          if (hasMatchingGemstone) return true;
        }
        
        // Check materials
        if (product.materials && Array.isArray(product.materials)) {
          const hasMatchingMaterial = product.materials.some(material => 
            material.material && material.material.toLowerCase().includes(searchLower)
          );
          if (hasMatchingMaterial) return true;
        }
        
        // Check ID as string
        if (product.id && product.id.toString().toLowerCase().includes(searchLower)) return true;
        
        return false;
      });
    }

    // Category filter
    if (categoryFilter !== 'all') {
      result = result.filter(product => product.jeweleryType === categoryFilter);
    }

    // Status filter
    if (statusFilter !== 'all') {
      result = result.filter(product => 
        statusFilter === 'active' ? product.active : !product.active
      );
    }

    // Material filter
    if (materialFilter !== 'all') {
      result = result.filter(product => 
        product.materials && product.materials.some(material => 
          material.material === materialFilter
        )
      );
    }

    setFilteredProducts(result);
  }, [searchTerm, categoryFilter, statusFilter, materialFilter, products]);

  const handleAddProduct = () => {
    setSelectedProduct(null);
    setShowModal(true);
  };

  const handleEditProduct = (product) => {
    setSelectedProduct(product);
    setShowModal(true);
  };

  const handleDeleteImage = async (imageId) => {
    try {
      const response = await axios.delete(`${API_BASE_URL}/admins/remove-image/${imageId}`);
      
      console.log("Deleting image with ID:", imageId);
      if (response.status === 200) {
        // Refresh the product list to reflect the changes
        fetchProducts();
        return true; // Return success
      } else {
        throw new Error(response.data.message || 'Failed to delete image');
      }
    } catch (err) {
      console.error('Error deleting image:', err);
      setError('Failed to delete image. Please try again.');
      throw err;
    }
  };

  const handleSaveProduct = async (productData, editType = null) => {
    try {
      // Use explicit editType parameter or fall back to activeEditSection
      const editSection = editType || activeEditSection;
      
      if (productData.id) {
        console.log('Edit type:', editSection);
        console.log('Product data:', productData);
        
        if (editSection === 'pricing') {
          // Send all material data as list for price variants
          const priceData = productData.materials.map(material => ({
            id: material.id || null,
            material: material.material,
            basePrice: material.basePrice.toString(),
            basePriceValue: material.basePriceValue || parseFloat(material.basePrice) || 0,
            isActive: material.isActive !== undefined ? material.isActive : true,
            discountPercentage: material.discountPercentage || 0,
            productId: productData.id
          }));
          
          await axios.post(`${API_BASE_URL}/admins/edit-add-new-variant`, priceData);
          
        } else if (editSection === 'basic') {
          // Update basic information only
          await axios.put(`${API_BASE_URL}/admins/edit-product-basic-info/${productData.id}`, {
            name: productData.name,
            description: productData.description,
            active: productData.isActive,
            jewelleryType: productData.jeweleryType,
            gemStones: productData.gemStones
          });
          
        } else if (editSection === 'images') {
          // Prepare image data for the endpoint - only include images that need to be saved
          const imageData = productData.productImages
            .filter(image => !image.markedForDeletion) // Exclude images marked for deletion
            .map(image => ({
              id: image.id || null,
              imgUrl: image.imgUrl,
              imageType: image.imageType,
              productId: productData.id,
              material: image.material || '' 
            }));
          
          // Send to the single endpoint for add/edit images
          if (imageData.length > 0) {
            await axios.post(`${API_BASE_URL}/admins/edit-add-new-image`, imageData);
          }
          
          // Handle images that were marked for deletion
          const imagesToDelete = productData.productImages
            .filter(image => image.markedForDeletion && image.id);
          
          for (const image of imagesToDelete) {
            await handleDeleteImage(image.id);
          }
        } else {
          // Default to full update if no specific section is specified
          await axios.put(`${API_BASE_URL}/admins/update-product/${productData.id}`, productData);
        }
      } else {
        // For new products
        const newProductData = {
          ...productData,
          materials: productData.materials.map(material => ({
            material: material.material,
            basePrice: material.basePrice.toString(),
            basePriceValue: material.basePriceValue || parseFloat(material.basePrice) || 0,
            isActive: material.isActive !== undefined ? material.isActive : true,
            discountPercentage: material.discountPercentage || 0
          }))
        };
        
        await axios.post(`${API_BASE_URL}/admins/add-product`, newProductData);
      }
      
      // Refresh the product list
      fetchProducts();
      setShowModal(false);
      setActiveEditSection(null);
      
      // Clear session storage
      sessionStorage.removeItem('editingProductId');
      sessionStorage.removeItem('editingProductOriginalData');
      
    } catch (err) {
      console.error('Error saving product:', err);
      setError('Failed to save product. Please try again.');
    }
  };

  const handleDeleteVariant = async (materialId) => {
    try {
      const response = await axios.put(`${API_BASE_URL}/admins/removeProductPrice/${materialId}`);
      
      // Check if the API returns a success message or status
      if (response.ok || response.status === 200) {
        fetchProducts();
        return true;
      } else {
        throw new Error(response.data.message || 'Failed to delete variant');
      }
    } catch (err) {
      console.error('Error deleting variant:', err);
      setError('Failed to delete variant. Please try again.');
      throw err;
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/admins/get-all-products`);
      setProducts(response.data);
      setFilteredProducts(response.data);
    } catch (err) {
      console.error('Error fetching products:', err);
      setError('Failed to fetch products. Please try again.');
    }
  };

  const confirmAction = (product, type) => {
    setSelectedProduct(product);
    setActionType(type);
    
    if (type === 'delete') {
      setShowDeleteConfirm(true);
    } else {
      setShowStatusConfirm(true);
    }
  };

  const handleDeleteProduct = async () => {
    try {
      await axios.put(`${API_BASE_URL}/admins/removeProduct/${selectedProduct.id}`);
      // Refresh the product list
      fetchProducts();
      setShowDeleteConfirm(false);
    } catch (err) {
      console.error('Error deleting product:', err);
      setError('Failed to delete product. Please try again.');
    }
  };

  const handleToggleStatus = async () => {
    try {
      if (selectedProduct.active) {
        // Deactivate product
        await axios.put(`${API_BASE_URL}/admins/removeProduct/${selectedProduct.id}`);
      } else {
        // Activate product
        await axios.put(`${API_BASE_URL}/admins/add-Product/${selectedProduct.id}`);
      }
      
      // Refresh the product list
      fetchProducts();
      setShowStatusConfirm(false);
    } catch (err) {
      console.error('Error updating product status:', err);
      setError('Failed to update product status. Please try again.');
    }
  };

  const getMainImage = (product) => {
    // Try to find a main image, or use the first image available
    const mainImage = product.productImages?.find(img => 
      img.imageType === 'Secondary' || img.imageType === 'Primary'
    );
    
    return mainImage ? mainImage.imgUrl : 
      (product.productImages?.length > 0 ? product.productImages[0].imgUrl : 
        product.name);
  };

  if (loading) {
    return (
      <div className="products-page">
        <div className="loading-spinner">
          <i className="fas fa-spinner fa-spin"></i>
          <p>Loading products...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="products-page">
        <div className="error-message">
          <i className="fas fa-exclamation-triangle"></i>
          <p>{error}</p>
          <button className="btn btn-primary" onClick={() => window.location.reload()}>
            <i className="fas fa-sync-alt"></i> Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="products-page">
      <div className="page-header">
        <div className="header-content">
          <h2 style={{color: 'black'}}><Gem size={32}/> Products</h2>
          <button className="btn btn-primary" onClick={handleAddProduct}>
            <i className="fas fa-plus"></i> Add New Product
          </button>
        </div>
      </div>

      {/* Filters Section */}
      <div className="card filters-card">
        <h3 style={{color: 'black'}}>Filter Products</h3>
        <div className="filters-grid">
          <div className="filter-group">
            <label style={{color: 'black'}}>Search</label>
            <div className="search-filter">
              <i className="fas fa-search"></i>
              <input 
                type="text" 
                placeholder="Search products by name, description, type, gemstones, materials or ID..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="filter-group">
            <label style={{color: 'black'}}>Jewelry Type</label>
            <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
              <option value="all" style={{color:'black'}}>All Types</option>
              {jewelryTypes.map(type => (
                <option key={type} value={type} style={{color:'black'}}>{type}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label style={{color: 'black'}} >Status</label>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="all" style={{color:'black'}}>All Statuses</option>
              <option value="active" style={{color:'black'}}>Active</option>
              <option value="inactive"style={{color:'black'}}>Inactive</option>
            </select>
          </div>

          <div className="filter-group">
            <label style={{color: 'black'}}>Material</label>
            <select value={materialFilter} onChange={(e) => setMaterialFilter(e.target.value)}>
              <option value="all">All Materials</option>
              {materials.map(material => (
                <option key={material} value={material} style={{color:'black'}}>{material} </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Products Table */}
      <div className="card">
        <div className="table-header">
          <h3 style={{color: 'black'}} >Jewelry Products ({filteredProducts.length})</h3>
          <div className="table-actions">
            <button className="btn-icon" title="Export">
              <i className="fas fa-download"></i>
            </button>
            <button className="btn-icon" title="Refresh" onClick={fetchProducts}>
              <i className="fas fa-sync-alt"></i>
            </button>
          </div>
        </div>
        
        <div className="table-container">
          {filteredProducts.length > 0 ? (
            <table className="data-table">
              <thead>
                <tr>
                  <th style={{color:'black'}}>Product</th>
                  <th style={{color:'black'}}>Type</th>
                  <th style={{color:'black'}}>Gemstones</th>
                  <th style={{color:'black'}}>Materials & Prices</th>
                  <th style={{color:'black'}}>Status</th>
                  <th style={{color:'black'}}>Created</th>
                  <th style={{color:'black'}}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map(product => (
                  <tr key={product.id}>
                    <td>
                      <div className="product-cell">
                        <div className="product-image">
                          <img src={getMainImage(product)} alt={product.name} />
                        </div>
                        <div className="product-details">
                          <div className="product-name" style={{color:'black'}}>{product.name}</div>
                          <div className="product-description">{product.description}</div>
                          <div className="product-id" style={{color:'black'}}>ID: {product.id}</div>
                        </div>
                      </div>
                    </td>
                    <td>{product.jeweleryType}</td>
                    <td>
                      <div className="gemstones-list">
                        {product.gemStones && product.gemStones.map(stone => (
                          <span key={stone} className="gemstone-tag">{stone}</span>
                        ))}
                      </div>
                    </td>
                    <td>
                      <div className="materials-prices">
                        {product.materials && product.materials
                          .map(material => (
                            <div key={material.material} className="material-price">
                              <span className="material">{material.material}:</span>
                              <span className="price">{material.basePrice}</span>
                            </div>
                          ))
                        }
                      </div>
                    </td>
                    <td>
                      <span className={`status status-${product.active ? 'active' : 'inactive'}`}>
                        {product.active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td>{new Date(product.createdAt).toLocaleDateString()}</td>
                    <td>
                      <div className="action-buttons">
                        <button 
                          className="btn-icon" 
                          title="Edit"
                          onClick={() => handleEditProduct(product)}
                        >
                          <i className="fas fa-edit"></i>
                        </button>
                        <button 
                          className="btn-icon" 
                          title={product.active ? 'Deactivate' : 'Activate'}
                          onClick={() => confirmAction(product, 'toggleStatus')}
                        >
                          <i className={product.active ? 'fas fa-eye-slash' : 'fas fa-eye'}></i>
                        </button>
                        <button 
                          className="btn-icon btn-danger" 
                          title="Delete"
                          onClick={() => confirmAction(product, 'delete')}
                        >
                          <i className="fas fa-trash"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="no-results">
              <i className="fas fa-search"></i>
              <p>No products found matching your filters</p>
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      {showModal && (
        <ProductModal 
          product={selectedProduct}
          onClose={() => {
            setShowModal(false);
            setActiveEditSection(null);
          }}
          onSave={handleSaveProduct}
          jewelryTypes={jewelryTypes}
          materials={materials}
          onDeleteVariant={handleDeleteVariant} 
          gemstones={gemstones}
          imageTypes={imageTypes}
          onToggleMaterialStatus={handleToggleMaterialStatus}
          onDeleteImage={handleDeleteImage} 
          activeEditSection={activeEditSection}
          setActiveEditSection={setActiveEditSection}
        />
      )}

      {showDeleteConfirm && (
        <ConfirmationModal
          title="Delete Product"
          message={`Are you sure you want to delete "${selectedProduct.name}"? This action cannot be undone.`}
          onConfirm={handleDeleteProduct}
          onCancel={() => setShowDeleteConfirm(false)}
          confirmText="Delete"
          confirmType="danger"
        />
      )}

      {showStatusConfirm && (
        <ConfirmationModal
          title={selectedProduct.active ? "Deactivate Product" : "Activate Product"}
          message={`Are you sure you want to ${selectedProduct.active ? 'deactivate' : 'activate'} "${selectedProduct.name}"?`}
          onConfirm={handleToggleStatus}
          onCancel={() => setShowStatusConfirm(false)}
          confirmText={selectedProduct.active ? "Deactivate" : "Activate"}
        />
      )}
    </div>
  );
};

export default Products;