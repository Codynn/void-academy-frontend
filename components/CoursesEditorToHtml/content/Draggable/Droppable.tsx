import React from 'react'
import { useDroppable } from '@dnd-kit/core'

export function Droppable({ dropId, children }: any) {
  const { isOver, setNodeRef } = useDroppable({
    id: dropId
  })
  const style = {
    color: isOver ? 'green' : undefined
  }

  return (
    <div ref={setNodeRef} style={style}>
      {children}
    </div>
  )
}
