export default function Card(props) {
  return (
    <div className="rounded-md bg-white p-4 shadow-md m-2">
      <h2 className="font-mclaren text-xl text-blue-500 font-bold">
        {props.name}
      </h2>
      <p>{props.content}</p>
    </div>
  );
}
