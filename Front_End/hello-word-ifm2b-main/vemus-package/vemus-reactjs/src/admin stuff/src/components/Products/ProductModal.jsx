// components/Products/ProductModal.js
import React, { useState, useEffect } from 'react';
import '../../../public/styles/ProductModal.scss';


const ProductModal = ({
  product,
  onClose,
  onSave,
  jewelryTypes,
  materials,
  gemstones,
  imageTypes,
  onToggleMaterialStatus,
  onDeleteImage
}) => {
  const [formData, setFormData] = useState({
    id: null,
    name: '',
    description: '',
    jeweleryType: '',
    gemStones: [],
    materials: [],
    productImages: [],
    isActive: true
  });

  const [newGemstone, setNewGemstone] = useState('');
  const [newImage, setNewImage] = useState({ imgUrl: '', imageType: '', material: '' });
  const [activeTab, setActiveTab] = useState('basic');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (product) {
      setFormData({
        id: product.id,
        name: product.name || '',
        description: product.description || '',
        jeweleryType: product.jeweleryType || '',
        gemStones: product.gemStones || [],
        materials: product.materials ? product.materials.map(material => ({
          ...material,
          isActive: material.active !== undefined ? material.active : true,
          id: material.id || null
        })) : [],
        productImages: product.productImages ? product.productImages.map(image => ({
          id: image.id || null,
          imgUrl: image.imgUrl || '',
          imageType: image.imageType || '',
          material: image.material || '',
          productId: product.id
        })) : [],
        isActive: product.active !== undefined ? product.active : true
      });
    } else {
      setFormData(prev => ({
        ...prev,
        materials: [{ material: '', basePrice: '', isActive: true }]
      }));
    }
  }, [product]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleMaterialChange = (index, field, value) => {
    setFormData(prev => {
      const updatedMaterials = [...prev.materials];
      updatedMaterials[index] = {
        ...updatedMaterials[index],
        [field]: field === 'basePrice' ? parseFloat(value) || 0 : value
      };
      return { ...prev, materials: updatedMaterials };
    });
  };

  const addMaterial = () => {
    setFormData(prev => ({
      ...prev,
      materials: [...prev.materials, { material: '', basePrice: '', isActive: true }]
    }));
  };

const toggleMaterialActiveStatus = async (index, materialId) => {
  if (materialId) {
    try {
      await onToggleMaterialStatus(materialId);
      
      // Update local state after successful API call
      setFormData(prev => {
        const updatedMaterials = [...prev.materials];
        updatedMaterials[index] = {
          ...updatedMaterials[index],
          isActive: !updatedMaterials[index].isActive
        };
        return { ...prev, materials: updatedMaterials };
      });
      
      return;
    } catch (error) {
      console.error('Failed to toggle variant status:', error);
      alert('Failed to update variant status. Please try again.');
      return;
    }
  }
  
   setFormData(prev => {
    const updatedMaterials = [...prev.materials];
    updatedMaterials[index] = {
      ...updatedMaterials[index],
      isActive: !updatedMaterials[index].isActive
    };
    return { ...prev, materials: updatedMaterials };
  });
};

  const addGemstone = () => {
    if (newGemstone && !formData.gemStones.includes(newGemstone)) {
      setFormData(prev => ({
        ...prev,
        gemStones: [...prev.gemStones, newGemstone]
      }));
      setNewGemstone('');
    }
  };

  const removeGemstone = (stone) => {
    setFormData(prev => ({
      ...prev,
      gemStones: prev.gemStones.filter(s => s !== stone)
    }));
  };

  const addImage = () => {
    if (newImage.imgUrl && newImage.imageType) {
      setFormData(prev => ({
        ...prev,
        productImages: [...prev.productImages, { 
          ...newImage, 
          id: null,
          productId: formData.id
        }]
      }));
      setNewImage({ imgUrl: '', imageType: '', material: '' });
    }
  };

 


  const removeImage = async (index, imageId) => {
  // If it's an existing image with an ID, call the delete endpoint via parent
  if (imageId && typeof onDeleteImage === 'function') {
    try {
      setLoading(true);
      const success = await onDeleteImage(imageId);
      
      if (success) {
        // Remove from local state after successful API call
        setFormData(prev => {
          const updatedImages = [...prev.productImages];
          updatedImages.splice(index, 1);
          return { ...prev, productImages: updatedImages };
        });
      }
      
    } catch (error) {
      console.error('Error deleting image:', error);
      alert('Failed to delete image. Please try again.');
    } finally {
      setLoading(false);
    }
  } else {
    // If it's a new image (no ID yet), just remove from local state
    setFormData(prev => {
      const updatedImages = [...prev.productImages];
      updatedImages.splice(index, 1);
      return { ...prev, productImages: updatedImages };
    });
  }
};


  const handleImageTypeChange = (index, newType) => {
    setFormData(prev => {
      const updatedImages = [...prev.productImages];
      updatedImages[index] = {
        ...updatedImages[index],
        imageType: newType
      };
      return { ...prev, productImages: updatedImages };
    });
  };

  const handleImageMaterialChange = (index, material) => {
    setFormData(prev => {
      const updatedImages = [...prev.productImages];
      updatedImages[index] = {
        ...updatedImages[index],
        material: material
      };
      return { ...prev, productImages: updatedImages };
    });
  };

  const handleImageUrlChange = (index, imgUrl) => {
    setFormData(prev => {
      const updatedImages = [...prev.productImages];
      updatedImages[index] = {
        ...updatedImages[index],
        imgUrl: imgUrl
      };
      return { ...prev, productImages: updatedImages };
    });
  };

  const handleSubmit = (section = null) => {
    if (section) {
      onSave(formData, section);
    } else {
      onSave(formData);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>{product ? 'Edit Product' : 'Add New Product'}</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="modal-tabs">
          <button 
            className={`tab-btn ${activeTab === 'basic' ? 'active' : ''}`}
            onClick={() => setActiveTab('basic')}
          >
            Basic Info
          </button>
          <button 
            className={`tab-btn ${activeTab === 'pricing' ? 'active' : ''}`}
            onClick={() => setActiveTab('pricing')}
          >
            Pricing
          </button>
          <button 
            className={`tab-btn ${activeTab === 'images' ? 'active' : ''}`}
            onClick={() => setActiveTab('images')}
          >
            Images
          </button>
        </div>

        <div className="modal-body">
          {activeTab === 'basic' && (
            <div className="tab-content">
              <div className="form-section">
                <h3>Basic Information</h3>
                <div className="form-group">
                  <label>Product Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter product name"
                  />
                </div>
                
                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Enter product description"
                    rows="3"
                  />
                </div>
                
                <div className="form-group">
                  <label>Jewelry Type</label>
                  <select
                    name="jeweleryType"
                    value={formData.jeweleryType}
                    onChange={handleInputChange}
                  >
                    <option value="">Select a type</option>
                    {jewelryTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
                
                <div className="form-group">
                  <label>Gemstones</label>
                  <div className="gemstone-input">
                    <select
                      value={newGemstone}
                      onChange={(e) => setNewGemstone(e.target.value)}
                    >
                      <option value="">Select a gemstone</option>
                      {gemstones.map(stone => (
                        <option key={stone} value={stone}>{stone}</option>
                      ))}
                    </select>
                    <button type="button" onClick={addGemstone} className="add-btn">
                      <span>+</span> Add
                    </button>
                  </div>
                  <div className="gemstone-tags">
                    {formData.gemStones.map(stone => (
                      <span key={stone} className="tag">
                        {stone}
                        <button type="button" onClick={() => removeGemstone(stone)}>×</button>
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="form-group checkbox-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      name="isActive"
                      checked={formData.isActive}
                      onChange={handleInputChange}
                    />
                    <span className="checkmark"></span>
                    Active Product
                  </label>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'pricing' && (
            <div className="tab-content">
              <div className="form-section">
                <h3>Pricing & Materials</h3>
                <div className="materials-container">
                  {formData.materials.map((material, index) => (
                    <div key={index} className="material-card">
                      <div className="material-header">
                        <h4>Material Variant #{index + 1}</h4>
                        <button
                          type="button"
                          className={`status-toggle-btn ${material.isActive ? 'deactivate' : 'activate'}`}
                          onClick={() => toggleMaterialActiveStatus(index, material.id)}
                        >
                          {material.isActive ? 'Deactivate' : 'Activate'}
                        </button>
                      </div>
                      <div className="material-content">
                        <div className="form-group">
                          <label>Material</label>
                          <select
                            value={material.material}
                            onChange={(e) => handleMaterialChange(index, 'material', e.target.value)}
                          >
                            <option value="">Select material</option>
                            {materials.map(mat => (
                              <option key={mat} value={mat}>{mat}</option>
                            ))}
                          </select>
                        </div>
                        
                        <div className="form-group">
                          <label>Price (R)</label>
                          <input
                            type="number"
                            placeholder="0.00"
                            value={material.basePriceValue || material.basePrice || ''}
                            onChange={(e) => handleMaterialChange(index, 'basePrice', e.target.value)}
                            min="0"
                            step="0.01"
                          />
                        </div>
                        
                        <div className="form-group checkbox-group">
                          <label className="checkbox-label">
                            <input
                              type="checkbox"
                              checked={material.isActive}
                              readOnly={true}
                            />
                            <span className="checkmark"></span>
                            Active Variant
                          </label>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                

                  <button type="button" onClick={addMaterial} className="add-material-btn">
                    <span>+</span> Add Material Variant
                  </button>

              </div>
            </div>
          )}

          {activeTab === 'images' && (
            <div className="tab-content">
              <div className="form-section">
                <h3>Product Images</h3>
                
                <div className="image-input-card">
                  <h4>Add New Image</h4>
                  <div className="image-input-fields">
                    <div className="form-group">
                      <label>Image URL</label>
                      <input
                        type="text"
                        placeholder="https://example.com/image.jpg"
                        value={newImage.imgUrl}
                        onChange={(e) => setNewImage({...newImage, imgUrl: e.target.value})}
                      />
                    </div>
                    
                    <div className="form-group">
                      <label>Image Type</label>
                      <select
                        value={newImage.imageType}
                        onChange={(e) => setNewImage({...newImage, imageType: e.target.value})}
                      >
                        <option value="">Select image type</option>
                        {imageTypes.map(type => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>
                    
                    <div className="form-group">
                      <label>Material</label>
                      <select
                        value={newImage.material}
                        onChange={(e) => setNewImage({...newImage, material: e.target.value})}
                      >
                        <option value="">Select material</option>
                        {materials.map(mat => (
                          <option key={mat} value={mat}>{mat}</option>
                        ))}
                      </select>
                    </div>
                    
                    <button type="button" onClick={addImage} className="add-image-btn">
                      Add Image
                    </button>
                  </div>
                </div>
                
                <div className="images-grid">
                  {formData.productImages.map((image, index) => (
                    <div key={image.id || `new-${index}`} className="image-card">
                      <div className="image-container">
                        <img src={image.imgUrl} alt={`Product ${index + 1}`} 
                          onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/150?text=Image+Not+Found';
                          }}
                        />
                        <button 
                          type="button" 
                          className="remove-image-btn"
                          onClick={() => removeImage(index, image.id)}
                          disabled={loading}
                        >
                          {loading ? '...' : '×'}
                        </button>
                      </div>
                      <div className="image-details">
                        <div className="form-group">
                          <label>Image URL</label>
                          <input
                            type="text"
                            value={image.imgUrl}
                            onChange={(e) => handleImageUrlChange(index, e.target.value)}
                            placeholder="Image URL"
                          />
                        </div>
                        
                        <div className="form-group">
                          <label>Image Type</label>
                          <select
                            value={image.imageType}
                            onChange={(e) => handleImageTypeChange(index, e.target.value)}
                          >
                            <option value="">Select image type</option>
                            {imageTypes.map(type => (
                              <option key={type} value={type}>{type}</option>
                            ))}
                          </select>
                        </div>
                        
                        <div className="form-group">
                          <label>Material</label>
                          <select
                            value={image.material || ''}
                            onChange={(e) => handleImageMaterialChange(index, e.target.value)}
                          >
                            <option value="">Select material</option>
                            {materials.map(mat => (
                              <option key={mat} value={mat}>{mat}</option>
                            ))}
                          </select>
                        </div>
                        
                        {image.id && (
                          <div className="image-id">
                            <small>ID: {image.id}</small>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="modal-footer">
          <div className="footer-actions">
            {product && (
              <button 
                type="button" 
                className="btn-secondary"
                onClick={() => handleSubmit(activeTab)}
              >
                Save {activeTab === 'basic' ? 'Basic Info' : activeTab === 'pricing' ? 'Pricing' : 'Images'}
              </button>
            )}
            
            {!product ? (
              <button 
                type="button" 
                className="btn-primary"
                onClick={() => handleSubmit()}
              >
                Create Product
              </button>
            ) : (
              <button 
                type="button" 
                className="btn-primary"
                onClick={() => handleSubmit('full')}
              >
                Save All Changes
              </button>
            )}
            
            <button type="button" className="btn-outline" onClick={onClose}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;