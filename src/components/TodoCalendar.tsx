import React, { useEffect, useState } from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import { useSelector, useDispatch } from 'react-redux';
import { AppDispatch, RootState } from '../store/store';
import { fetchTodos, selectAllTodos } from '../features/todos/todoSlice';
import { Todo } from '../types/todo';
import TodoPopup from './TodoPopup';
import 'react-big-calendar/lib/css/react-big-calendar.css';

const localizer = momentLocalizer(moment);

const TodoCalendar: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const todos = useSelector((state: RootState) => selectAllTodos(state));
  const [selectedTodo, setSelectedTodo] = useState<Todo | null>(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  useEffect(() => {
    // dispatch(fetchTodosForMonth({ userId: '', date: (new Date()).toISOString()})); 
    dispatch(fetchTodos({ status: '', page: 1, perPage: 1000 })); // Fetch all todos
  }, [dispatch]);

  const events = todos.map(todo => ({
    id: todo.id,
    title: todo.title,
    start: new Date(todo.dueOn as string),
    end: new Date(todo.dueOn as string),
    allDay: true,
    resource: todo,
  }));

  const handleSelectEvent = (event: { resource: Todo }) => {
    setSelectedTodo(event.resource);
    setIsPopupOpen(true);
  };

  const closePopup = () => {
    setIsPopupOpen(false);
    setSelectedTodo(null);
  };

  return (
    <div className="h-screen p-4 bg-white">
      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        style={{ height: 'calc(100vh - 100px)' }}
        onSelectEvent={handleSelectEvent}
        className="bg-white shadow-lg rounded-lg"
      />
      {selectedTodo && (
        <TodoPopup 
          todo={selectedTodo} 
          onClose={closePopup} 
          isOpen={isPopupOpen}
        />
      )}
    </div>
  );
};

export default TodoCalendar;
