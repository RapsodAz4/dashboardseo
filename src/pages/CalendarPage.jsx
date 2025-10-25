import React, { useState } from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';

const localizer = momentLocalizer(moment);

const CalendarPage = () => {
  const [events, setEvents] = useState([]);
  const [note, setNote] = useState('');
  const [selectedDate, setSelectedDate] = useState(null);

  const handleSelectSlot = ({ start, end }) => {
    setSelectedDate(start);
    // Optionally, open a modal or form to add a new event/note
  };

  const handleAddNote = () => {
    if (note.trim() && selectedDate) {
      const newEvent = {
        id: events.length,
        title: note,
        start: selectedDate,
        end: selectedDate, // For a note, start and end can be the same
        allDay: true,
      };
      setEvents([...events, newEvent]);
      setNote('');
      setSelectedDate(null);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Calendario y Notas</h1>
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1 bg-white p-4 rounded-lg shadow-md">
          <Calendar
            localizer={localizer}
            events={events}
            startAccessor="start"
            endAccessor="end"
            style={{ height: 500 }}
            selectable
            onSelectSlot={handleSelectSlot}
          />
        </div>
        <div className="lg:w-1/3 bg-white p-4 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold mb-4">Agregar Nota</h2>
          {selectedDate && (
            <p className="mb-2">
              Nota para: {moment(selectedDate).format('MMMM Do YYYY')}
            </p>
          )}
          <textarea
            className="w-full p-2 border border-gray-300 rounded-md mb-4"
            rows="4"
            placeholder="Escribe tu nota aquí..."
            value={note}
            onChange={(e) => setNote(e.target.value)}
          ></textarea>
          <button
            className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
            onClick={handleAddNote}
            disabled={!selectedDate || !note.trim()}
          >
            Guardar Nota
          </button>
          <div className="mt-6">
            <h3 className="text-xl font-semibold mb-3">Notas Existentes</h3>
            {events.length === 0 ? (
              <p className="text-gray-500">No hay notas aún.</p>
            ) : (
              <ul>
                {events.map((event) => (
                  <li key={event.id} className="mb-2 p-2 border-b border-gray-200">
                    <p className="font-medium">{moment(event.start).format('MMMM Do YYYY')}:</p>
                    <p>{event.title}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarPage;
