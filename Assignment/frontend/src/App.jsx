import { useState } from 'react';
import { ComponentProvider } from './context/ComponentContext';
import Header from './components/Header';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Dashboard from './components/Dashboard';

function App() {
  const [showDashboard, setShowDashboard] = useState(false);

  return (
    <ComponentProvider>
      <div className="min-h-screen flex flex-col">
        {showDashboard ? (
          <div>
            <div className="bg-gray-800 text-white py-4 px-4">
              <div className="container mx-auto max-w-6xl flex justify-between items-center">
                <h2 className="text-xl font-bold">Dashboard Mode</h2>
                <button
                  onClick={() => setShowDashboard(false)}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
                >
                  View Site
                </button>
              </div>
            </div>
            <Dashboard />
          </div>
        ) : (
          <div className="flex flex-col min-h-screen bg-gray-50">
            <button
              onClick={() => setShowDashboard(true)}
              className="fixed top-4 right-4 z-50 px-4 py-2 bg-gray-800 text-white rounded-lg shadow-lg hover:bg-gray-700 transition-colors"
            >
              Open Dashboard
            </button>
            <Header />
            <Navbar />
            <main className="flex-grow container mx-auto max-w-6xl px-4 py-12 bg-white">
              <div className="bg-white rounded-lg shadow-md p-8 text-center">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">
                  Welcome to the Main Page
                </h2>
                <p className="text-gray-600 text-lg">
                  Use the "Open Dashboard" button to edit Header, Navbar, and Footer content.
                  All changes are saved instantly and reflected without page refresh.
                </p>
              </div>
            </main>
            <Footer />
          </div>
        )}
      </div>
    </ComponentProvider>
  );
}

export default App;
