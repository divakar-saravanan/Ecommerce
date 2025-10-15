import React, { useState } from 'react';

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleSearch = () => {
    onSearch(query);
  };

  const containerStyle = {
    backgroundColor: '#ffffff',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '12px',
    borderRadius: '50px',
    boxShadow: '0 6px 20px rgba(0, 0, 0, 0.08)',
    margin: '20px auto',
    width: '90%',
    maxWidth: '600px',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  };

  const inputStyle = {
    flex: 1,
    padding: '14px 18px',
    fontSize: '16px',
    border: 'none',
    borderRadius: '50px 0 0 50px',
    outline: 'none',
    backgroundColor: '#f7f7f7',
    transition: 'background-color 0.3s ease, box-shadow 0.3s ease',
  };

  const buttonStyle = {
    padding: '14px 24px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    fontSize: '16px',
    cursor: 'pointer',
    borderRadius: '0 50px 50px 0',
    transition: 'background-color 0.3s ease, transform 0.2s ease',
  };

  return (
    <div
      style={containerStyle}
      onMouseOver={(e) => e.currentTarget.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.15)'}
      onMouseOut={(e) => e.currentTarget.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.08)'}
    >
      <input
        type="text"
        placeholder="Search here..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={inputStyle}
      />
      <button
        onClick={handleSearch}
        style={buttonStyle}
        onMouseOver={(e) => e.target.style.backgroundColor = '#0056b3'}
        onMouseOut={(e) => e.target.style.backgroundColor = '#007bff'}
      >
        🔍
      </button>
    </div>
  );
};

export default SearchBar;
