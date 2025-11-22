import React, { useState } from 'react';
import StudentList from './components/StudentList';
import StudentForm from './components/StudentForm';
import GradeForm from './components/GradeForm';
import SearchBar from './components/SearchBar';
import Statistics from './components/Statistics';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('list');
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [searchResults, setSearchResults] = useState(null);

  const showStudentList = () => {
    setCurrentView('list');
    setSelectedStudent(null);
    setSearchResults(null);
  };

  const showStudentForm = (student = null) => {
    setSelectedStudent(student);
    setCurrentView('form');
  };

  const showGradeForm = (student) => {
    setSelectedStudent(student);
    setCurrentView('grade');
  };

  const showGrades = (student) => {
    setSelectedStudent(student);
    setCurrentView('grades');
  };

  const handleSearchResults = (results) => {
    setSearchResults(results);
    setCurrentView('search');
  };

  const renderContent = () => {
    switch (currentView) {
      case 'form':
        return (
          <StudentForm
            student={selectedStudent}
            onSave={showStudentList}
            onCancel={showStudentList}
          />
        );
      
      case 'grade':
        return (
          <GradeForm
            student={selectedStudent}
            onSave={showStudentList}
            onCancel={showStudentList}
          />
        );
      
      case 'search':
        return (
          <div>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h4>Результаты поиска</h4>
              <button className="btn btn-outline-secondary" onClick={showStudentList}>
                Вернуться к списку
              </button>
            </div>
            {searchResults && searchResults.length > 0 ? (
              <div className="table-responsive">
                <table className="table table-striped">
                  <thead>
                    <tr>
                      <th>ФИО</th>
                      <th>Группа</th>
                      <th>Email</th>
                      <th>Средний балл</th>
                    </tr>
                  </thead>
                  <tbody>
                    {searchResults.map(student => (
                      <tr key={student.id}>
                        <td>{student.full_name}</td>
                        <td>{student.group}</td>
                        <td>{student.email}</td>
                        <td>
                          <span className={`badge bg-${student.average_grade >= 3.5 ? 'success' : 'warning'}`}>
                            {student.average_grade || 'Нет оценок'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="alert alert-info">
                По вашему запросу ничего не найдено.
              </div>
            )}
          </div>
        );
      
      default:
        return (
          <div>
            <div className="row">
              <div className="col-md-8">
                <SearchBar onSearchResults={handleSearchResults} />
              </div>
              <div className="col-md-4">
                <Statistics />
              </div>
            </div>
            
            <StudentList
              onEdit={showStudentForm}
              onShowGrades={showGrades}
              onAddGrade={showGradeForm}
            />
          </div>
        );
    }
  };

  return (
    <div className="container-fluid">
      <header className="bg-dark text-white p-3 mb-4">
        <div className="container">
          <div className="row align-items-center">
            <div className="col">
              <h1 className="h3 mb-0">📚 Студенческий журнал</h1>
              <p className="mb-0 text-light">Учет студентов и оценок</p>
            </div>
            <div className="col-auto">
              <button
                className="btn btn-outline-light"
                onClick={showStudentList}
                disabled={currentView === 'list'}
              >
                📋 Список студентов
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="container">
        {renderContent()}
      </main>

      <footer className="bg-light mt-5 py-4">
        <div className="container text-center text-muted">
          <p>Студенческий журнал &copy; 2025</p>
        </div>
      </footer>
    </div>
  );
}

export default App;