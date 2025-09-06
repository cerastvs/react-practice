function List(props) {
  if (!props.animals) {
    return <div>Loading...</div>;
  }

  if (props.animals.length === 0) {
    return <div>There is no animals in the list!</div>;
  }

  return (
    <ul>
      {props.animals.map((animal) => {
        return <li key={animal}>{animal}</li>;
      })}
    </ul>
  );
}

export default function App() {
  const animals = ["tiger"];
  return (
    <>
      <h1>ANimals</h1>
      <List animals={animals} />
    </>
  );
}
