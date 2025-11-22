import React, { useState, useEffect } from 'react';
import { statisticsAPI } from '../services/api';

const Statistics = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStatistics();
  }, []);

  const loadStatistics = async () => {
    try {
      const response = await statisticsAPI.get();
      setStats(response.data);
    } catch (error) {
      console.error('Error loading statistics:', error);
      alert('Ошибка при загрузке статистики');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center">Загрузка статистики...</div>;
  if (!stats) return null;

  return (
    <div className="card">
      <div className="card-header">
        <h5 className="card-title mb-0">Статистика журнала</h5>
      </div>
      <div className="card-body">
        <div className="row text-center">
          <div className="col-md-4 mb-3">
            <div className="card bg-primary text-white">
              <div className="card-body">
                <h3>{stats.total_students}</h3>
                <p className="mb-0">Всего студентов</p>
              </div>
            </div>
          </div>
          
          <div className="col-md-4 mb-3">
            <div className="card bg-success text-white">
              <div className="card-body">
                <h3>{stats.average_grade_all}</h3>
                <p className="mb-0">Средний балл</p>
              </div>
            </div>
          </div>
          
          <div className="col-md-4 mb-3">
            <div className="card bg-info text-white">
              <div className="card-body">
                <h3>{stats.groups_count}</h3>
                <p className="mb-0">Количество групп</p>
              </div>
            </div>
          </div>
        </div>

        {stats.groups_list && stats.groups_list.length > 0 && (
          <div className="mt-3">
            <h6>Группы в системе:</h6>
            <div className="d-flex flex-wrap gap-2">
              {stats.groups_list.map((group, index) => (
                <span key={index} className="badge bg-secondary">{group}</span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Statistics;