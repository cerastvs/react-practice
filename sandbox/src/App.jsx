import { useState } from "react";

console.log("sadsad");

function Input({ placeHolder, value, onChange }) {
  return (
    <input
      type="text"
      placeholder={placeHolder}
      value={value}
      onChange={onChange}
    />
  );
}

export default function App() {
  const [person, setPerson] = useState({ name: "John", age: 100 });
  const [fname, setFname] = useState("");
  const [lname, setLname] = useState("");
  const [fullName, setFullname] = useState({ fName: "There!", lName: "" });

  const handleIncreaseAge = () => {
    setPerson({ ...person, age: person.age + 1 });
  };

  function handleFname(e) {
    setFname(e.target.value);
    setFullname({ ...fullName, fName: e.target.value });
  }
  function handleLname(e) {
    setLname(e.target.value);
    setFullname({ ...fullName, lName: e.target.value });
  }

  return (
    <>
      <Input placeHolder={"firstName"} value={fname} onChange={handleFname} />
      <Input placeHolder={"lastName"} value={lname} onChange={handleLname} />
      <h1>{`Hello, ${fullName.fName} ${fullName.lName}`}</h1>
      <h2>{person.age}</h2>
      <button onClick={handleIncreaseAge}>Increase age</button>
    </>
  );
}
