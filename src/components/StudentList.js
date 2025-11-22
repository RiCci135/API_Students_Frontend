import React, { useState, useEffect } from 'react';
import { studentAPI, gradeAPI } from '../services/api';

const StudentList = ({ onEdit, onShowGrades, onAddGrade }) => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterGroup, setFilterGroup] = useState('');

  useEffect(() => {
    loadStudents();
  }, [filterGroup]);

  const loadStudents = async () => {
    try {
      const params = filterGroup ? { group: filterGroup } : {};
      const response = await studentAPI.getAll(params);
      setStudents(response.data);
    } catch (error) {
      console.error('Error loading students:', error);
      alert('Ошибка при загрузке студентов');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Вы уверены, что хотите удалить студента?')) {
      try {
        await studentAPI.delete(id);
        loadStudents();
        alert('Студент удален успешно');
      } catch (error) {
        console.error('Error deleting student:', error);
        alert('Ошибка при удалении студента');
      }
    }
  };

  const getGradeColor = (grade) => {
    if (grade >= 4.5) return 'success';
    if (grade >= 3.5) return 'warning';
    return 'danger';
  };

  if (loading) return <div className="text-center">Загрузка...</div>;

  return (
    <div>
      <div className="row mb-3">
        <div className="col-md-4">
          <select
            className="form-select"
            value={filterGroup}
            onChange={(e) => setFilterGroup(e.target.value)}
          >
            <option value="">Все группы</option>
            <option value="ИТ-101">ИТ-101</option>
            <option value="ИТ-102">ИТ-102</option>
            <option value="ПИ-201">ПИ-201</option>
            <option value="ПИ-202">ПИ-202</option>
          </select>
        </div>
        <div className="col-md-8 text-end">
          <button className="btn btn-primary" onClick={() => onEdit(null)}>
            Добавить студента
          </button>
        </div>
      </div>

      <div className="table-responsive">
        <table className="table table-striped table-hover">
          <thead className="table-dark">
            <tr>
              <th>ФИО</th>
              <th>Группа</th>
              <th>Email</th>
              <th>Телефон</th>
              <th>Дата поступления</th>
              <th>Средний балл</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.full_name}</td>
                <td>{student.group}</td>
                <td>{student.email}</td>
                <td>{student.phone || '-'}</td>
                <td>{new Date(student.enrollment_date).toLocaleDateString('ru-RU')}</td>
                <td>
                  <span className={`badge bg-${getGradeColor(student.average_grade)}`}>
                    {student.average_grade || 'Нет оценок'}
                  </span>
                </td>
                <td>
                  <button
                    className="btn btn-sm btn-outline-primary me-1"
                    onClick={() => onEdit(student)}
                    title="Редактировать"
                  >
                    ✏️
                  </button>
                  <button
                    className="btn btn-sm btn-outline-success me-1"
                    onClick={() => onShowGrades(student)}
                    title="Просмотреть оценки"
                  >
                    📊
                  </button>
                  <button
                    className="btn btn-sm btn-outline-info me-1"
                    onClick={() => onAddGrade(student)}
                    title="Добавить оценку"
                  >
                    ➕
                  </button>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => handleDelete(student.id)}
                    title="Удалить"
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {students.length === 0 && (
          <div className="text-center text-muted py-4">
            Студенты не найдены
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentList;