import React from "react";
import HorizontalDraggable from "./Draggable/HorizontalDraggable";
import VerticalDraggable from "./Draggable/VerticalDraggable";

export function Draggable({ data }: { data: any }) {
  switch (data.draggableType) {
    case "vertical":
      return <VerticalDraggable data={data.items}></VerticalDraggable>;
      break;
    case "horizontal":
      return <HorizontalDraggable data={data.items}></HorizontalDraggable>;
    default:
      <p className="my-40 text-4xl">-----Wrong Draggable type-----</p>;
  }
}
