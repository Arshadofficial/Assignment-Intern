import { createContext, useContext, useState, useEffect } from 'react';
import { fetchComponents, saveComponents } from '../services/api';

const ComponentContext = createContext();

export const ComponentProvider = ({ children }) => {
  const [components, setComponents] = useState({
    header: {
      title: 'Welcome to Our Website',
      imageUrl: '',
    },
    navbar: {
      links: [
        { label: 'Home', url: '/' },
        { label: 'About', url: '/about' },
        { label: 'Contact', url: '/contact' },
      ],
    },
    footer: {
      email: 'arshathofficial31@gmail.com',
      phone: '075 8229303',
      address: 'Kandy',
    },
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadComponents();
  }, []);

  const loadComponents = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchComponents();
      if (data) {
        setComponents(data);
      }
    } catch (err) {
      console.error('Failed to load components:', err);
      setError('Failed to load data. Using default values.');
    } finally {
      setLoading(false);
    }
  };

  const updateComponents = async (updatedComponents) => {
    try {
      setError(null);
      setComponents(updatedComponents);
      await saveComponents(updatedComponents);
    } catch (err) {
      console.error('Failed to save components:', err);
      setError('Failed to save changes. Please try again.');
      await loadComponents();
      throw err;
    }
  };

  const updateSection = async (section, data) => {
    const updatedComponents = {
      ...components,
      [section]: {
        ...components[section],
        ...data,
      },
    };
    await updateComponents(updatedComponents);
  };

  const value = {
    components,
    loading,
    error,
    updateComponents,
    updateSection,
    loadComponents,
  };

  return (
    <ComponentContext.Provider value={value}>
      {children}
    </ComponentContext.Provider>
  );
};

export const useComponents = () => {
  const context = useContext(ComponentContext);
  if (!context) {
    throw new Error('useComponents must be used within ComponentProvider');
  }
  return context;
};
