import Profile from "../pages/Profile";
import { Link } from "react-router-dom";
export default function App() {
  return (
    <>
      <h1>WOLCOME TO THE HOME PAGE!</h1>
      <Link to="profile">profile page</Link>
    </>
  );
}
