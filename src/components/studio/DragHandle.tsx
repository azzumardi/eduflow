import { GripVertical } from 'lucide-react';

export function DragHandle(props: React.HTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className="cursor-grab active:cursor-grabbing p-1 text-gray-400 hover:text-gray-600 touch-none"
      {...props}
    >
      <GripVertical className="w-4 h-4" />
    </button>
  );
}
