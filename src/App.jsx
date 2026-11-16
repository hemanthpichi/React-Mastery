import { useState, useEffect } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import DashboardSection from './components/DashboardSection';
import ProjectCard from './components/ProjectCard';
import AddProjectForm from './components/AddProjectForm';
import About from './pages/About';
import ProjectDetails from './pages/ProjectDetails';

export default function App() {
  // 1. Explicit 3-state API pattern (Data, Loading, Error)
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // 2. Fetch live products from Fake Store API on mount
  useEffect(() => {
    async function loadProducts() {
      try {
        setIsLoading(true);
        setError(null);

        const response = await fetch('https://fakestoreapi.com/products');

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const rawProducts = await response.json();

        const formattedProjects = rawProducts.map((item) => ({
          id: `prod-${item.id}`,
          title: item.title,
          version: `$${item.price}`,
          isProd: item.category === "men's clothing"
        }));

        setProjects(formattedProjects);
      } catch (err) {
        setError(err.message || 'Failed to fetch products from FakeStoreAPI.');
      } finally {
        setIsLoading(false);
      }
    }

    loadProducts();
  }, []);


  // 3. Handler for adding new items via your form
  function handleAddProject(newProject) {
    setProjects((prev) => [...prev, newProject]);
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', background: '#121212', color: '#fff', minHeight: '100vh' }}>
      <nav style={{ marginBottom: '20px', display: 'flex', gap: '15px', borderBottom: '1px solid #333', paddingBottom: '10px' }}>
        <Link to="/" style={{ color: '#00adb5', textDecoration: 'none', fontWeight: 'bold' }}>Dashboard</Link>
        <Link to="/about" style={{ color: '#00adb5', textDecoration: 'none', fontWeight: 'bold' }}>About</Link>
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            <>
              <AddProjectForm onAddProject={handleAddProject} />

              {isLoading && (
                <p style={{ color: '#00adb5' }}>⏳ Fetching live items from FakeStoreAPI...</p>
              )}

              {error && (
                <p style={{ color: '#ff4444' }}>⚠️ Error: {error}</p>
              )}

              {!isLoading && !error && (
                <DashboardSection sectionTitle="Live FakeStore Inventory">
                  {projects.map((project) => (
                    <ProjectCard
                      key={project.id}
                      id={project.id}
                      name={project.title}
                      version={project.version}
                      isProduction={project.isProd}
                    />
                  ))}
                </DashboardSection>

              )}
            </>
          }
        />
        <Route path="/about" element={<About />} />
        <Route path="/project/:projectId" element={<ProjectDetails />} />
      </Routes>
    </div>
  );
}
