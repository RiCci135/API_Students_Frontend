import React, { useState } from 'react';
import { gradeAPI } from '../services/api';

const GradeForm = ({ student, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    subject: '',
    grade: '',
    date_received: new Date().toISOString().split('T')[0],
    description: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.subject.trim()) {
      newErrors.subject = 'Предмет обязателен';
    }
    
    if (!formData.grade) {
      newErrors.grade = 'Оценка обязательна';
    } else if (formData.grade < 1 || formData.grade > 5) {
      newErrors.grade = 'Оценка должна быть от 1 до 5';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setLoading(true);
    try {
      await gradeAPI.create({
        ...formData,
        student_id: student.id,
        grade: parseInt(formData.grade)
      });
      onSave();
    } catch (error) {
      console.error('Error saving grade:', error);
      alert('Ошибка при сохранении оценки');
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
          Добавление оценки для {student.full_name}
        </h5>
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label htmlFor="subject" className="form-label">Предмет *</label>
              <input
                type="text"
                className={`form-control ${errors.subject ? 'is-invalid' : ''}`}
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Введите название предмета"
              />
              {errors.subject && (
                <div className="invalid-feedback">{errors.subject}</div>
              )}
            </div>

            <div className="col-md-6 mb-3">
              <label htmlFor="grade" className="form-label">Оценка *</label>
              <select
                className={`form-select ${errors.grade ? 'is-invalid' : ''}`}
                id="grade"
                name="grade"
                value={formData.grade}
                onChange={handleChange}
              >
                <option value="">Выберите оценку</option>
                <option value="5">5 - Отлично</option>
                <option value="4">4 - Хорошо</option>
                <option value="3">3 - Удовлетворительно</option>
                <option value="2">2 - Неудовлетворительно</option>
                <option value="1">1 - Очень плохо</option>
              </select>
              {errors.grade && (
                <div className="invalid-feedback">{errors.grade}</div>
              )}
            </div>
          </div>

          <div className="mb-3">
            <label htmlFor="date_received" className="form-label">Дата получения</label>
            <input
              type="date"
              className="form-control"
              id="date_received"
              name="date_received"
              value={formData.date_received}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="description" className="form-label">Описание</label>
            <textarea
              className="form-control"
              id="description"
              name="description"
              rows="3"
              value={formData.description}
              onChange={handleChange}
              placeholder="Дополнительная информация об оценке..."
            />
          </div>

          <div className="d-flex gap-2">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Сохранение...' : 'Добавить оценку'}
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

export default GradeForm;