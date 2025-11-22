import React, { useState } from 'react';
import { searchAPI } from '../services/api';

const SearchBar = ({ onSearchResults }) => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    
    if (!query.trim()) {
      alert('Введите поисковый запрос');
      return;
    }

    setLoading(true);
    try {
      const response = await searchAPI.search(query);
      onSearchResults(response.data);
    } catch (error) {
      console.error('Error searching:', error);
      alert('Ошибка при поиске');
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setQuery('');
    onSearchResults(null);
  };

  return (
    <div className="card mb-4">
      <div className="card-body">
        <h5 className="card-title">Поиск студентов</h5>
        <form onSubmit={handleSearch}>
          <div className="input-group">
            <input
              type="text"
              className="form-control"
              placeholder="Поиск по ФИО, группе или email..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading || !query.trim()}
            >
              {loading ? 'Поиск...' : 'Найти'}
            </button>
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={handleClear}
              disabled={!query}
            >
              Очистить
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SearchBar;