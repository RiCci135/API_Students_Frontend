import React, { useState, useEffect } from 'react';
import { studentAPI } from '../services/api';

const StudentForm = ({ student, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    full_name: '',
    group: '',
    email: '',
    phone: '',
    enrollment_date: new Date().toISOString().split('T')[0]
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (student) {
      setFormData({
        full_name: student.full_name,
        group: student.group,
        email: student.email,
        phone: student.phone || '',
        enrollment_date: student.enrollment_date
      });
    }
  }, [student]);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.full_name.trim()) {
      newErrors.full_name = 'ФИО обязательно';
    }
    
    if (!formData.group.trim()) {
      newErrors.group = 'Группа обязательна';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email обязателен';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Некорректный email';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setLoading(true);
    try {
      if (student) {
        await studentAPI.update(student.id, formData);
      } else {
        await studentAPI.create(formData);
      }
      onSave();
    } catch (error) {
      console.error('Error saving student:', error);
      alert('Ошибка при сохранении студента');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  return (
    <div className="card">
      <div className="card-header">
        <h5 className="card-title mb-0">
          {student ? 'Редактирование студента' : 'Добавление студента'}
        </h5>
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label htmlFor="full_name" className="form-label">ФИО *</label>
              <input
                type="text"
                className={`form-control ${errors.full_name ? 'is-invalid' : ''}`}
                id="full_name"
                name="full_name"
                value={formData.full_name}
                onChange={handleChange}
                placeholder="Введите ФИО студента"
              />
              {errors.full_name && (
                <div className="invalid-feedback">{errors.full_name}</div>
              )}
            </div>

            <div className="col-md-6 mb-3">
              <label htmlFor="group" className="form-label">Группа *</label>
              <select
                className={`form-select ${errors.group ? 'is-invalid' : ''}`}
                id="group"
                name="group"
                value={formData.group}
                onChange={handleChange}
              >
                <option value="">Выберите группу</option>
                <option value="ИТ-101">ИТ-101</option>
                <option value="ИТ-102">ИТ-102</option>
                <option value="ПИ-201">ПИ-201</option>
                <option value="ПИ-202">ПИ-202</option>
              </select>
              {errors.group && (
                <div className="invalid-feedback">{errors.group}</div>
              )}
            </div>
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label htmlFor="email" className="form-label">Email *</label>
              <input
                type="email"
                className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="student@example.com"
              />
              {errors.email && (
                <div className="invalid-feedback">{errors.email}</div>
              )}
            </div>

            <div className="col-md-6 mb-3">
              <label htmlFor="phone" className="form-label">Телефон</label>
              <input
                type="tel"
                className="form-control"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+7 (XXX) XXX-XX-XX"
              />
            </div>
          </div>

          <div className="mb-3">
            <label htmlFor="enrollment_date" className="form-label">Дата поступления</label>
            <input
              type="date"
              className="form-control"
              id="enrollment_date"
              name="enrollment_date"
              value={formData.enrollment_date}
              onChange={handleChange}
            />
          </div>

          <div className="d-flex gap-2">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Сохранение...' : (student ? 'Обновить' : 'Создать')}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancel}
            >
              Отмена
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StudentForm;