import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

export default function ProjectDetails() {
  // 1. Grab the dynamic :projectId segment from the URL (e.g., "prod-1")
  const { projectId } = useParams();

  // 2. Explicit 3-state pattern for single-item API fetching
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // 3. Re-run whenever projectId in the URL changes!
  useEffect(() => {
    async function loadSingleProduct() {
      // Handle locally created form items (which don't exist on FakeStoreAPI)
      if (projectId.startsWith('srv-')) {
        setError('This is a locally created service (not stored on FakeStoreAPI).');
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        setError(null);

        // Convert "prod-1" -> "1" for FakeStoreAPI endpoint
        const numericId = projectId.replace('prod-', '');
        const response = await fetch(`https://fakestoreapi.com{numericId}`);

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        setProduct(data);
      } catch (err) {
        setError(err.message || 'Failed to load product details.');
      } finally {
        setIsLoading(false);
      }
    }

    loadSingleProduct();
  }, [projectId]); // <-- Notice projectId in the dependency array!

  return (
    <div style={{ background: '#1e1e1e', padding: '25px', borderRadius: '8px', border: '1px solid #333', maxWidth: '650px' }}>
      <Link to="/" style={{ color: '#00adb5', textDecoration: 'none', fontSize: '14px', display: 'inline-block', marginBottom: '15px' }}>
        ⬅️ Back to Dashboard
      </Link>

      {isLoading && <p style={{ color: '#00adb5' }}>⏳ Fetching live details for {projectId}...</p>}

      {error && <p style={{ color: '#ff4444' }}>⚠️ {error}</p>}

      {!isLoading && !error && product && (
        <div>
          <span style={{ background: '#00adb5', color: '#121212', padding: '3px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase' }}>
            {product.category}
          </span>

          <h2 style={{ marginTop: '12px', marginBottom: '10px' }}>{product.title}</h2>

          <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start', marginTop: '15px', flexWrap: 'wrap' }}>
            <img
              src={product.image}
              alt={product.title}
              style={{ width: '140px', height: '140px', objectFit: 'contain', background: '#fff', padding: '10px', borderRadius: '6px' }}
            />

            <div style={{ flex: 1, minWidth: '220px' }}>
              <p style={{ fontSize: '22px', fontWeight: 'bold', color: '#00adb5', margin: '0 0 10px 0' }}>
                ${product.price}
              </p>
              <p style={{ color: '#ccc', lineHeight: '1.5', fontSize: '14px' }}>
                {product.description}
              </p>
              <p style={{ color: '#aaa', fontSize: '13px', marginTop: '12px' }}>
                ⭐ Rating: <strong>{product.rating?.rate}</strong> / 5 ({product.rating?.count} reviews)
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
