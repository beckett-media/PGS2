import { useContext } from "react";
import { TokenContext } from "../AppRouter";



const Testing = () => {
  // Retrieve token from context
  const token = useContext(TokenContext);

  console.log("Token:", token);
  return (
    <div className="Testing">
      <h1>Testing</h1>
      {[...Array(10).keys()].map((_, val) => {
        return <span key={val}> {val} </span>
      })}
    </div>
  );
}

export default Testing;
