"use client";
// libs
import { useEffect, useRef } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
// others
import { cn } from "@/lib/utils";

const SortableSongRow = ({
  id,
  disabled = false,
  children
}: {
  id: string;
  disabled?: boolean;
  children: React.ReactNode;
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id, disabled });
  const wasDragged = useRef(false);

  useEffect(() => {
    if (isDragging) wasDragged.current = true;
  }, [isDragging]);

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={cn(
        isDragging && "bg-muted relative z-10 rounded-md opacity-70 shadow-lg"
      )}
      onPointerDownCapture={() => (wasDragged.current = false)}
      onClickCapture={(e) => {
        if (wasDragged.current) {
          e.stopPropagation();
          wasDragged.current = false;
        }
      }}
      {...(disabled ? {} : attributes)}
      {...listeners}
      onKeyDown={(e) => {
        if (e.target === e.currentTarget) listeners?.onKeyDown?.(e);
      }}
    >
      {children}
    </div>
  );
};

export default SortableSongRow;
