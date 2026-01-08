import { useComponents } from '../context/ComponentContext';

const Navbar = () => {
  const { components } = useComponents();
  const { links } = components.navbar;

  return (
    <nav className="bg-gray-800 text-white shadow-lg">
      <div className="container mx-auto max-w-6xl px-4">
        <ul className="flex flex-wrap justify-center md:justify-start gap-6 py-4">
          {links && links.length > 0 ? (
            links.map((link, index) => (
              <li key={index}>
                <a
                  href={link.url || '#'}
                  className="text-white hover:text-blue-300 transition-colors duration-200 font-medium px-3 py-2 rounded hover:bg-gray-700"
                >
                  {link.label || `Link ${index + 1}`}
                </a>
              </li>
            ))
          ) : (
            <li className="text-gray-400">No navigation links configured</li>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
