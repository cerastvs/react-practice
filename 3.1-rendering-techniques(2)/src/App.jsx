function ListItem(prop) {
  return (
    <li className="item">{prop.isPacked ? prop.name + "✅" : prop.name}</li>
  );
}

function Item({ name, isPacked }) {
  return <ListItem name={name} isPacked={isPacked}></ListItem>;
}

export default function App() {
  return (
    <>
      <h1>Sally Ride's Packing List</h1>
      <ul>
        <Item isPacked={true} name="Space Suit" />
        <Item isPacked={true} name="Helmet with a golden leaf" />
        <Item isPacked={false} name="Photo of Tam" />
      </ul>
    </>
  );
}
