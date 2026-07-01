import React, { useState, useEffect } from 'react';
import '@fortawesome/fontawesome-free/css/all.min.css';

const Sidebar = ({ setSelectedGodown }) => {
  const [isOpen, setIsOpen] = useState(true);
  const [godowns, setGodowns] = useState([]);
  const [expanded, setExpanded] = useState({});
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      if (!mobile) {
        setIsOpen(true);
      }
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  useEffect(() => {
    const fetchGodowns = async () => {
      try {
        const response = await fetch('http://127.0.0.1:8000/godown');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setGodowns(data);
      } catch (error) {
        console.error('Error fetching godowns:', error);
      }
    };
    fetchGodowns();
  }, []);

  const getChildGodowns = (parentId) => {
    return godowns.filter((godown) => godown.parent_godown === parentId);
  };

  const toggleDropdown = (id) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const renderGodownTree = (parentId) => {
    const childGodowns = getChildGodowns(parentId);
    const isExpanded = expanded[parentId];

    return (
      <ul
        className={`pl-4 overflow-hidden transition-all duration-300 ease-in-out ${
          isExpanded ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        {childGodowns.map((godown) => (
          <li key={godown.id}>
            <div className="flex items-center">
              <button
                onClick={() => {
                  setSelectedGodown(godown);
                  toggleDropdown(godown.id);
                }}
                className="text-left block w-full px-4 py-2 hover:bg-gray-700 rounded-lg transition-all duration-200 flex items-center text-white"
              >
                <i className={`fas fa-warehouse mr-2`}></i>
                {godown.name}
                {getChildGodowns(godown.id).length > 0 && (
                  <i
                    className={`fas ${
                      expanded[godown.id] ? 'fa-chevron-up' : 'fa-chevron-down'
                    } ml-auto`}
                  ></i>
                )}
              </button>
            </div>
            {renderGodownTree(godown.id)}
          </li>
        ))}
      </ul>
    );
  };

  const filteredGodowns = godowns.filter(
    (godown) =>
      godown.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      getChildGodowns(godown.id).some((child) =>
        child.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
  );

  return (
    <>
      {/* Sidebar Toggle Button - only visible on mobile when sidebar is closed */}
      {isMobile && !isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed top-4 left-4 text-gray-700 bg-gray-300 hover:bg-gray-400 focus:outline-none p-2 rounded-full transition-colors duration-200 ease-in-out z-50 scrollbar-hide"
        >
          <i className="fas fa-bars" />
        </button>
      )}

      {/* Overlay for mobile */}
      {isMobile && isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      {/* Sidebar Content */}
      <div
        className={`fixed top-0 left-0 h-screen text-white bg-gray-800 shadow-lg z-50 transform transition-transform duration-300 ease-in-out scrollbar-hide ${
          isMobile
            ? isOpen
              ? 'translate-x-0 w-full'
              : '-translate-x-full w-full'
            : 'translate-x-0 w-64'
        }`}
      >
 
        {/* Sidebar Content */}
        <div className="flex flex-col h-full p-4 overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-center h-16 border-b border-gray-700">
            <h1
              className={`text-lg font-bold ${
                isOpen || !isMobile ? 'opacity-100' : 'opacity-0'
              } transition-opacity duration-300`}
            >
              Godowns
            </h1>
          </div>

          {/* Search Input */}
          {(isOpen || !isMobile) && (
            <div className="mt-4">
              <input
                type="text"
                placeholder="Search Godowns..."
                className="border p-2 rounded-lg w-full bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          )}

          {/* Godown Tree */}
          <nav className="mt-4 overflow-y-auto flex-1">
            <ul className="flex flex-col">
              {filteredGodowns
                .filter((g) => g.parent_godown === null)
                .map((godown) => (
                  <li key={godown.id}>
                    <div className="flex items-center">
                      <button
                        onClick={() => {
                          setSelectedGodown(godown);
                          toggleDropdown(godown.id);
                        }}
                        className="text-left block w-full px-4 py-2 hover:bg-gray-700 rounded-lg transition-all duration-200 flex items-center text-white"
                      >
                        <i className={`fas fa-warehouse mr-2`}></i>
                        {godown.name}
                        {getChildGodowns(godown.id).length > 0 && (
                          <i
                            className={`fas ${
                              expanded[godown.id] ? 'fa-chevron-up' : 'fa-chevron-down'
                            } ml-auto`}
                          ></i>
                        )}
                      </button>
                    </div>
                    {renderGodownTree(godown.id)}
                  </li>
                ))}
            </ul>
          </nav>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
