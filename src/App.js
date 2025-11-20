import React, { useState, useEffect } from 'react';
import { Plus, Target, CheckSquare, Image, BookOpen, Menu, X, Edit2, Trash2, Save } from 'lucide-react';

const App = () => {
  // Initialize state with localStorage or default values
  const [activeSection, setActiveSection] = useState(() => {
    return localStorage.getItem('lifeboard-activeSection') || 'goals';
  });
  
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  // Initialize goals from localStorage
  const [goals, setGoals] = useState(() => {
    const saved = localStorage.getItem('lifeboard-goals');
    return saved ? JSON.parse(saved) : [
      { id: 1, title: 'Learn React Development', description: 'Master React hooks and state management', progress: 75, priority: 'high' },
      { id: 2, title: 'Read 12 Books This Year', description: 'Expand knowledge through regular reading', progress: 40, priority: 'medium' },
      { id: 3, title: 'Exercise 4x Per Week', description: 'Maintain physical fitness and health', progress: 60, priority: 'high' }
    ];
  });

  // Initialize tasks from localStorage
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('lifeboard-tasks');
    return saved ? JSON.parse(saved) : [
      { id: 1, text: 'Review project requirements', completed: true, priority: 'high' },
      { id: 2, text: 'Prepare presentation slides', completed: false, priority: 'medium' },
      { id: 3, text: 'Call client about feedback', completed: false, priority: 'high' },
      { id: 4, text: 'Update portfolio website', completed: false, priority: 'low' }
    ];
  });

  // Initialize vision items from localStorage
  const [visionItems, setVisionItems] = useState(() => {
    const saved = localStorage.getItem('lifeboard-visionItems');
    return saved ? JSON.parse(saved) : [
      { id: 1, type: 'quote', content: 'The future belongs to those who believe in the beauty of their dreams.' },
      { id: 2, type: 'image', content: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=200&fit=crop' },
      { id: 3, type: 'quote', content: 'Success is not final, failure is not fatal: it is the courage to continue that counts.' },
      { id: 4, type: 'image', content: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=300&h=200&fit=crop' }
    ];
  });

  // Initialize notes from localStorage
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('lifeboard-notes');
    return saved || `# Daily Reflection - ${new Date().toLocaleDateString()}

## What went well today:
- Completed morning workout routine
- Made progress on React project
- Had a productive team meeting

## Areas for improvement:
- Could have been more focused during work hours
- Need to spend more time on personal reading

## Tomorrow's priorities:
- Finish the dashboard component
- Review quarterly goals
- Plan weekend activities

## Gratitude:
I'm grateful for the opportunity to learn new technologies and the support of my team.`;
  });

  // Save to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('lifeboard-activeSection', activeSection);
  }, [activeSection]);

  useEffect(() => {
    localStorage.setItem('lifeboard-goals', JSON.stringify(goals));
  }, [goals]);

  useEffect(() => {
    localStorage.setItem('lifeboard-tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('lifeboard-visionItems', JSON.stringify(visionItems));
  }, [visionItems]);

  useEffect(() => {
    localStorage.setItem('lifeboard-notes', notes);
  }, [notes]);

  // Modal states
  const [showGoalModal, setShowGoalModal] = useState(false);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [showVisionModal, setShowVisionModal] = useState(false);
  const [editingGoal, setEditingGoal] = useState(null);
  const [newGoal, setNewGoal] = useState({ title: '', description: '', progress: 0, priority: 'medium' });
  const [newTask, setNewTask] = useState({ text: '', priority: 'medium' });
  const [newVisionItem, setNewVisionItem] = useState({ type: 'quote', content: '' });

  // Navigation items
  const navItems = [
    { id: 'goals', label: 'Goals Board', icon: Target },
    { id: 'tasks', label: 'Daily Planner', icon: CheckSquare },
    { id: 'vision', label: 'Vision Board', icon: Image },
    { id: 'notes', label: 'Journal', icon: BookOpen }
  ];

  // Export data function
  const exportData = () => {
    const data = {
      goals,
      tasks,
      visionItems,
      notes,
      exportDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `lifeboard-backup-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Import data function
  const importData = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        if (data.goals) setGoals(data.goals);
        if (data.tasks) setTasks(data.tasks);
        if (data.visionItems) setVisionItems(data.visionItems);
        if (data.notes) setNotes(data.notes);
        alert('Data imported successfully!');
      } catch (error) {
        alert('Error importing data. Please check the file format.');
      }
    };
    reader.readAsText(file);
  };

  // Goal functions
  const addGoal = () => {
    if (newGoal.title.trim()) {
      const goal = {
        id: Date.now(),
        ...newGoal
      };
      setGoals([...goals, goal]);
      setNewGoal({ title: '', description: '', progress: 0, priority: 'medium' });
      setShowGoalModal(false);
    }
  };

  const updateGoal = () => {
    if (editingGoal && newGoal.title.trim()) {
      setGoals(goals.map(goal => 
        goal.id === editingGoal.id ? { ...editingGoal, ...newGoal } : goal
      ));
      setEditingGoal(null);
      setNewGoal({ title: '', description: '', progress: 0, priority: 'medium' });
      setShowGoalModal(false);
    }
  };

  const deleteGoal = (id) => {
    setGoals(goals.filter(goal => goal.id !== id));
  };

  const startEditGoal = (goal) => {
    setEditingGoal(goal);
    setNewGoal({
      title: goal.title,
      description: goal.description,
      progress: goal.progress,
      priority: goal.priority
    });
    setShowGoalModal(true);
  };

  // Task functions
  const addTask = () => {
    if (newTask.text.trim()) {
      const task = {
        id: Date.now(),
        ...newTask,
        completed: false
      };
      setTasks([...tasks, task]);
      setNewTask({ text: '', priority: 'medium' });
      setShowTaskModal(false);
    }
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  // Vision board functions
  const addVisionItem = () => {
    if (newVisionItem.content.trim()) {
      const item = {
        id: Date.now(),
        ...newVisionItem
      };
      setVisionItems([...visionItems, item]);
      setNewVisionItem({ type: 'quote', content: '' });
      setShowVisionModal(false);
    }
  };

  const deleteVisionItem = (id) => {
    setVisionItems(visionItems.filter(item => item.id !== id));
  };

  // Priority color mapping
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  // Render functions for each section
  const renderGoalsBoard = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Goals Board</h2>
        <button
          onClick={() => setShowGoalModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 btn-hover"
        >
          <Plus size={16} />
          Add Goal
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {goals.map((goal) => (
          <div key={goal.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow card-hover">
            <div className="flex justify-between items-start mb-4">
              <h3 className="font-semibold text-gray-800">{goal.title}</h3>
              <div className="flex gap-1">
                <button
                  onClick={() => startEditGoal(goal)}
                  className="text-gray-500 hover:text-blue-600 transition-colors p-1 rounded"
                >
                  <Edit2 size={14} />
                </button>
                <button
                  onClick={() => deleteGoal(goal.id)}
                  className="text-gray-500 hover:text-red-600 transition-colors p-1 rounded"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
            <p className="text-gray-600 text-sm mb-4 leading-relaxed">{goal.description}</p>
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium">Progress</span>
                <span className="font-semibold text-blue-600">{goal.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full progress-bar"
                  style={{ width: `${goal.progress}%` }}
                ></div>
              </div>
            </div>
            <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${getPriorityColor(goal.priority)}`}>
              {goal.priority} priority
            </span>
          </div>
        ))}
      </div>
    </div>
  );

  const renderDailyPlanner = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Daily Planner</h2>
        <button
          onClick={() => setShowTaskModal(true)}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2 btn-hover"
        >
          <Plus size={16} />
          Add Task
        </button>
      </div>
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="space-y-3">
          {tasks.map((task) => (
            <div
              key={task.id}
              className={`flex items-center gap-3 p-4 rounded-lg border transition-all duration-200 ${
                task.completed 
                  ? 'bg-green-50 border-green-200 animate-fade-in' 
                  : 'bg-white border-gray-200 hover:border-gray-300'
              }`}
            >
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
                className="w-5 h-5 text-green-600 rounded focus:ring-green-500 focus:ring-2"
              />
              <span className={`flex-1 transition-all ${
                task.completed 
                  ? 'line-through text-gray-500' 
                  : 'text-gray-800'
              }`}>
                {task.text}
              </span>
              <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(task.priority)}`}>
                {task.priority}
              </span>
              <button
                onClick={() => deleteTask(task.id)}
                className="text-gray-500 hover:text-red-600 transition-colors p-1 rounded"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
          {tasks.length === 0 && (
            <div className="text-center py-12">
              <CheckSquare size={48} className="mx-auto text-gray-300 mb-4" />
              <p className="text-gray-500 text-lg mb-2">No tasks yet</p>
              <p className="text-gray-400 text-sm">Add your first task to get started!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderVisionBoard = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Vision Board</h2>
        <button
          onClick={() => setShowVisionModal(true)}
          className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-2 btn-hover"
        >
          <Plus size={16} />
          Add Item
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {visionItems.map((item) => (
          <div
            key={item.id}
            className="relative bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow group card-hover"
          >
            <button
              onClick={() => deleteVisionItem(item.id)}
              className="absolute top-2 right-2 z-10 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
            >
              <X size={12} />
            </button>
            {item.type === 'image' ? (
              <img
                src={item.content}
                alt="Vision"
                className="w-full h-48 object-cover"
                loading="lazy"
              />
            ) : (
              <div className="p-6 h-48 flex items-center justify-center bg-gradient-to-br from-purple-100 to-blue-100">
                <p className="text-gray-800 text-center font-medium leading-relaxed text-sm">
                  "{item.content}"
                </p>
              </div>
            )}
          </div>
        ))}
        {visionItems.length === 0 && (
          <div className="col-span-full text-center py-12">
            <Image size={48} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500 text-lg mb-2">No vision items yet</p>
            <p className="text-gray-400 text-sm">Add some inspiration to get motivated!</p>
          </div>
        )}
      </div>
    </div>
  );

  const renderJournal = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Daily Journal</h2>
      <div className="bg-white rounded-lg shadow-md p-6">
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full h-96 p-4 border border-gray-200 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm leading-relaxed"
          placeholder="Write your thoughts, reflections, and daily experiences here..."
        />
        <div className="mt-4 flex justify-end">
          <button 
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 btn-hover"
            onClick={() => {
              // Auto-save functionality (already handled by useEffect)
              const toast = document.createElement('div');
              toast.className = 'fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50 animate-slide-up';
              toast.textContent = 'Notes saved!';
              document.body.appendChild(toast);
              setTimeout(() => document.body.removeChild(toast), 2000);
            }}
          >
            <Save size={16} />
            Save Notes
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile menu overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden modal-backdrop"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <div className={`fixed left-0 top-0 h-full w-64 bg-white shadow-lg z-30 transform transition-transform duration-300 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:translate-x-0`}>
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold text-gray-800">LifeBoard</h1>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-gray-500 hover:text-gray-700 p-1 rounded"
            >
              <X size={20} />
            </button>
          </div>
        </div>
        <nav className="p-4">
          <ul className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => {
                      setActiveSection(item.id);
                      setSidebarOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                      activeSection === item.id
                        ? 'bg-blue-100 text-blue-700 shadow-sm'
                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'
                    }`}
                  >
                    <Icon size={20} />
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Main content */}
      <div className="lg:ml-64">
        {/* Top bar */}
        <div className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-gray-600 hover:text-gray-800 p-2 rounded-lg hover:bg-gray-100"
            >
              <Menu size={24} />
            </button>
            <div className="flex items-center gap-4">
              <button
                onClick={exportData}
                className="text-sm bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors btn-hover"
              >
                Export Data
              </button>
              <label className="text-sm bg-green-600 text-white px-3 py-2 rounded-lg hover:bg-green-700 transition-colors cursor-pointer btn-hover">
                Import Data
                <input
                  type="file"
                  accept=".json"
                  onChange={importData}
                  className="hidden"
                />
              </label>
            </div>
            <div className="text-sm text-gray-500 font-medium">
              {new Date().toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </div>
          </div>
        </div>

        {/* Content area */}
        <div className="p-6">
          {activeSection === 'goals' && renderGoalsBoard()}
          {activeSection === 'tasks' && renderDailyPlanner()}
          {activeSection === 'vision' && renderVisionBoard()}
          {activeSection === 'notes' && renderJournal()}
        </div>
      </div>

      {/* Goal Modal */}
      {showGoalModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 modal-backdrop">
          <div className="bg-white rounded-lg max-w-md w-full p-6 animate-slide-up">
            <h3 className="text-lg font-semibold mb-4">
              {editingGoal ? 'Edit Goal' : 'Add New Goal'}
            </h3>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Goal title"
                value={newGoal.title}
                onChange={(e) => setNewGoal({ ...newGoal, title: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <textarea
                placeholder="Description"
                value={newGoal.description}
                onChange={(e) => setNewGoal({ ...newGoal, description: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows="3"
              />
              <div>
                <label className="block text-sm font-medium mb-2">Progress: {newGoal.progress}%</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={newGoal.progress}
                  onChange={(e) => setNewGoal({ ...newGoal, progress: parseInt(e.target.value) })}
                  className="w-full"
                />
              </div>
              <select
                value={newGoal.priority}
                onChange={(e) => setNewGoal({ ...newGoal, priority: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="low">Low Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="high">High Priority</option>
              </select>
            </div>
            <div className="flex gap-2 mt-6">
              <button
                onClick={editingGoal ? updateGoal : addGoal}
                className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors btn-hover"
              >
                {editingGoal ? 'Update' : 'Add'} Goal
              </button>
              <button
                onClick={() => {
                  setShowGoalModal(false);
                  setEditingGoal(null);
                  setNewGoal({ title: '', description: '', progress: 0, priority: 'medium' });
                }}
                className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Task Modal */}
      {showTaskModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 modal-backdrop">
          <div className="bg-white rounded-lg max-w-md w-full p-6 animate-slide-up">
            <h3 className="text-lg font-semibold mb-4">Add New Task</h3>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Task description"
                value={newTask.text}
                onChange={(e) => setNewTask({ ...newTask, text: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
              <select
                value={newTask.priority}
                onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="low">Low Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="high">High Priority</option>
              </select>
            </div>
            <div className="flex gap-2 mt-6">
              <button
                onClick={addTask}
                className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors btn-hover"
              >
                Add Task
              </button>
              <button
                onClick={() => {
                  setShowTaskModal(false);
                  setNewTask({ text: '', priority: 'medium' });
                }}
                className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Vision Modal */}
      {showVisionModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 modal-backdrop">
          <div className="bg-white rounded-lg max-w-md w-full p-6 animate-slide-up">
            <h3 className="text-lg font-semibold mb-4">Add Vision Item</h3>
            <div className="space-y-4">
              <select
                value={newVisionItem.type}
                onChange={(e) => setNewVisionItem({ ...newVisionItem, type: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="quote">Inspirational Quote</option>
                <option value="image">Image URL</option>
              </select>
              {newVisionItem.type === 'quote' ? (
                <textarea
                  placeholder="Enter your inspirational quote..."
                  value={newVisionItem.content}
                  onChange={(e) => setNewVisionItem({ ...newVisionItem, content: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  rows="3"
                />
              ) : (
                <input
                  type="url"
                  placeholder="Enter image URL..."
                  value={newVisionItem.content}
                  onChange={(e) => setNewVisionItem({ ...newVisionItem, content: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              )}
            </div>
            <div className="flex gap-2 mt-6">
              <button
                onClick={addVisionItem}
                className="flex-1 bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition-colors btn-hover"
              >
                Add Item
              </button>
              <button
                onClick={() => {
                  setShowVisionModal(false);
                  setNewVisionItem({ type: 'quote', content: '' });
                }}
                className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App