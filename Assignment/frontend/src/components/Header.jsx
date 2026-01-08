import { useComponents } from '../context/ComponentContext';

const Header = () => {
  const { components } = useComponents();
  const { title, imageUrl } = components.header;

  return (
    <header className="sticky top-0 z-40 w-full bg-gradient-to-r from-blue-600 to-blue-800 text-white py-8 px-4 shadow-lg">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <h1 className="text-3xl md:text-4xl font-bold text-center md:text-left">
            {title || 'Welcome to Our Website'}
          </h1>
          {imageUrl ? (
            <div className="w-full md:w-auto">
              <img
                src={imageUrl}
                alt="Header"
                className="w-full md:w-64 h-48 object-cover rounded-lg shadow-lg"
              />
            </div>
          ) : (
            <div className="w-full md:w-64 h-48 bg-white/20 rounded-lg flex items-center justify-center">
              <p className="text-white/60 text-sm">No image uploaded</p>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
