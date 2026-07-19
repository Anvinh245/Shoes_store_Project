import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css';

function MenuItem({ item }) {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { label, path, icon, children } = item;
  const hasChildren = children && children.length > 0;

  const isActive = location.pathname === path ||
    (hasChildren && children.some(child => location.pathname.includes(child.path) || location.search.includes(child.path.split('?')[1])));

  const getIconSymbol = (iconName) => {
    switch (iconName) {
      case 'home': return '⌂';
      case 'shoe': return '☰';
      case 'shopping-cart': return '🛒';
      case 'mail': return '✉';
      case 'shield': return '🛡';
      case 'info': return 'ℹ';
      default: return '•';
    }
  };

  return (
    <li className="menu-item-li">
      <div
        className={`menu-item-header ${isActive ? 'active' : ''}`}
        onClick={() => hasChildren && setIsOpen(!isOpen)}
      >
        <span
          className={`menu-icon ${isActive || isOpen ? 'highlight' : ''}`}
          style={{ transform: (hasChildren && isOpen) ? 'rotate(90deg)' : 'rotate(0deg)' }}
        >
          {getIconSymbol(icon)}
        </span>

        <Link to={hasChildren ? "#" : path} className={`menu-link ${isActive || isOpen ? 'active' : ''}`}>
          {label}
        </Link>
      </div>

      {hasChildren && (
        <div className="submenu-container" style={{ maxHeight: isOpen ? '300px' : '0px' }}>
          <ul className="submenu-list">
            {children.map((child, index) => {
              const isSubActive = location.search.includes(child.path.split('?')[1]) || (child.label === 'All Products' && location.pathname === '/products' && !location.search);
              return (
                <li key={index} className="submenu-item">
                  <Link
                    to={child.path}
                    className={`submenu-link ${isSubActive ? 'active' : ''}`}
                    style={{ fontWeight: child.label === 'All Products' ? 'bold' : 'normal' }}
                  >
                    {child.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </li>
  );
}

function Sidebar({ items, lengthRange, setLengthRange }) {
  return (
    <aside className="sidebar-aside">
      <ul className="sidebar-list">
        {items.map((item, index) => (
          <MenuItem key={index} item={item} />
        ))}
      </ul>

      <div className="sidebar-filter-wrapper">
        <p className="filter-label-text">FILTER BY SIZE</p>
        <div className="filter-controls">
          <select
            className="sidebar-custom-select"
            value={lengthRange}
            onChange={(e) => setLengthRange(e.target.value)}
          >
            <option value="24-30">All Sizes (24-30cm)</option>
            <option value="24-25.9">Small (Under 26cm)</option>
            <option value="26-28">Medium (26-28cm)</option>
            <option value="28.1-30">Large (Over 28cm)</option>
          </select>

          {lengthRange !== '24-30' && (
            <button className="reset-link" onClick={() => setLengthRange('24-30')}>
              Reset Filter
            </button>
          )}
        </div>
      </div>

      <div className="sidebar-footer">
        <p>⚙️ SETTINGS</p>
        <p>❓ HELP CENTER</p>
      </div>
    </aside>
  );
}

export default Sidebar;