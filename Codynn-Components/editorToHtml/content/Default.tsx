export function Default({ id, data }: { id: string; data: any }) {
  console.log("Default", id, data);
  return <div></div>;
  return <div className="mt-3 mb-1">{data?.text}</div>;
}
