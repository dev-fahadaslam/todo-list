import React from 'react';
import { Todo } from '../types/todo';
import { Dialog } from './catalyst/dialog';
import { Badge } from './catalyst/badge';
import { X } from 'lucide-react';

interface TodoPopupProps {
    todo: Todo;
    onClose: () => void;
    isOpen: boolean;
}

const TodoPopup: React.FC<TodoPopupProps> = ({ todo, onClose, isOpen }) => {
    return (
        <Dialog open={isOpen} onClose={onClose}>
            <div className="bg-white rounded-lg p-6 max-w-md w-full mx-auto">
                <div className="flex justify-between items-start mb-4">
                    <h2 className="text-2xl font-bold">{todo.title}</h2>
                    <button
                        onClick={onClose}
                        className="text-gray-500 hover:text-gray-700 focus:outline-none"
                    >
                        <X className="h-6 w-6" />
                    </button>
                </div>
                <div className="mt-4">
                    <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-500">Status:</span>
                        <Badge
                            className={`text-xs font-semibold px-2 py-1 rounded-full ${todo.status === 'pending' ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'
                                }`}
                        >
                            {(todo.status as string).charAt(0).toUpperCase() + (todo.status as string).slice(1)}
                        </Badge>
                    </div>
                </div>
                <p className="text-sm text-gray-500 mt-4">
                    <b>Description:</b> {todo.description}
                </p>
                {todo.dueOn && (
                    <p className="text-sm text-gray-500 mt-4">
                        <b>Due:</b> {new Date(todo.dueOn).toLocaleDateString()}
                    </p>
                )}
            </div>
        </Dialog>
    );
};

export default TodoPopup;

