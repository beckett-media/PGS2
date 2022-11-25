import { useEffect } from "react";
import { Dropdown } from "react-bootstrap";
export default function SetIntersectionDropdown({setSearch, setSetSearch}) {
    const handleDropdownChange = (e) => {
        console.log(e.target.outerText)
        if(e.target.outerText === "Set") {
            setSetSearch(true)
        }else {
            setSetSearch(false)
        }
    }
  return (
    <Dropdown onChange={handleDropdownChange}>
      <Dropdown.Toggle variant="success" id="dropdown-basic">
        {setSearch ? "Set" : "Intersection"}
      </Dropdown.Toggle>

      <Dropdown.Menu >
        <Dropdown.Item onClick={handleDropdownChange}>Set</Dropdown.Item>
        <Dropdown.Item  onClick={handleDropdownChange}>Intersection</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  );
};