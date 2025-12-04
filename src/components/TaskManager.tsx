'use client'

import { useState } from 'react'
import { addTask, removeTask } from '../Features/Task/taskSlice'
import { useAppDispatch } from '../hooks/useAppDispatch'
import { useAppSelector } from '../hooks/useAppSelector'

export default function TaskManager() {
  const [taskText, setTaskText] = useState('')
  const dispatch = useAppDispatch()
  const tasks = useAppSelector((state) => state.task.tasks)

  const handleAddTask = () => {
    if (taskText.trim()) {
      dispatch(addTask({
        id: Date.now(),
        text: taskText,
        completed: false
      }))
      setTaskText('')
    }
  }

  const handleRemoveTask = (id: number) => {
    dispatch(removeTask(id))
  }

  return (
    <div className="p-4 bg-white rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">Task Manager (Redux Test)</h2>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={taskText}
          onChange={(e) => setTaskText(e.target.value)}
          placeholder="Enter a task..."
          className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          onKeyPress={(e) => e.key === 'Enter' && handleAddTask()}
        />
        <button
          onClick={handleAddTask}
          className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Add Task
        </button>
      </div>

      <div className="space-y-2">
        {tasks.length === 0 ? (
          <p className="text-gray-500">No tasks yet. Add one above!</p>
        ) : (
          tasks.map((task) => (
            <div key={task.id} className="flex items-center justify-between p-2 bg-gray-50 rounded-md">
              <span className={task.completed ? 'line-through text-gray-500' : ''}>
                {task.text}
              </span>
              <button
                onClick={() => handleRemoveTask(task.id)}
                className="px-2 py-1 text-red-500 hover:text-red-700 focus:outline-none"
              >
                Remove
              </button>
            </div>
          ))
        )}
      </div>

      <div className="mt-4 text-sm text-gray-600">
        Total tasks: {tasks.length}
      </div>
    </div>
  )
}
