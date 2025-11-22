'use client';

import { useState } from 'react';
import { ArrowRightIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';

export default function Page() {
  const [tasks, setTasks] = useState<string[]>([]);
  const [newTask, setNewTask] = useState('');

  // Función para agregar una nueva tarea
  const addTask = () => {
    if (newTask.trim()) {
      setTasks([...tasks, newTask]);
      setNewTask('');
    }
  };

  // Función para eliminar una tarea
  const deleteTask = (index: number) => {
    setTasks(tasks.filter((task, i) => i !== index));
  };

  return (
    <main className="flex min-h-screen flex-col p-6">
      <div className="flex h-20 shrink-0 items-end rounded-lg bg-blue-500 p-4 md:h-52">
        <h1 className="text-white text-3xl">My Tasks</h1>
      </div>
      <div className="mt-4 flex grow flex-col gap-4 md:flex-row">
        <div className="flex flex-col justify-center gap-6 rounded-lg bg-gray-50 px-6 py-10 md:w-2/5 md:px-20">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Add a new task"
            className="border p-2 rounded-md"
          />
          <button
            onClick={addTask}
            className="bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-400"
          >
            Add Task
          </button>

          <ul className="mt-4">
            {tasks.map((task, index) => (
              <li key={index} className="flex justify-between items-center">
                <span>{task}</span>
                <button
                  onClick={() => deleteTask(index)}
                  className="text-red-500 hover:text-red-400"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex items-center justify-center p-6 md:w-3/5 md:px-28 md:py-12">
          {/* Aquí podrías agregar una imagen o cualquier otro contenido */}
        </div>
      </div>
    </main>
  );
}
