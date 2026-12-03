import { FaStarOfLife } from "react-icons/fa6";

export function Delimiter({ id }: { id: string }) {
  return (
    <div id={id} className="flex gap-10 my-5 justify-center">
      <FaStarOfLife />
      <FaStarOfLife />
      <FaStarOfLife />
    </div>
  );
}
