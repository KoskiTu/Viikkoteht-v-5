import { useReducer } from 'react';

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

type TodoAction =
  | { type: 'ADD'; payload: string }
  | { type: 'TOGGLE'; payload: string }
  | { type: 'REMOVE'; payload: string };

const todoReducer = (state: Todo[], action: TodoAction): Todo[] => {
  switch (action.type) {
    case 'ADD':
      if (!action.payload.trim()) return state;
      return [
        ...state,
        {
          id: Date.now().toString(),
          text: action.payload.trim(),
          completed: false,
        },
      ];
    case 'TOGGLE':
      return state.map((todo) =>
        todo.id === action.payload
          ? { ...todo, completed: !todo.completed }
          : todo
      );
    case 'REMOVE':
      return state.filter((todo) => todo.id !== action.payload);
    default:
      return state;
  }
};

export const useTodos = () => {
  const [todos, dispatch] = useReducer(todoReducer, []);

  const addTodo = (text: string) => {
    dispatch({ type: 'ADD', payload: text });
  };

  const toggleTodo = (id: string) => {
    dispatch({ type: 'TOGGLE', payload: id });
  };

  const removeTodo = (id: string) => {
    dispatch({ type: 'REMOVE', payload: id });
  };

  return {
    todos,
    addTodo,
    toggleTodo,
    removeTodo,
  };
};