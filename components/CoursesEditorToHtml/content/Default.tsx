export function Default({ id, data }: { id: string; data: any }) {
  return <div>{data?.text}</div>;
}
