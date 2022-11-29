import { useEffect } from 'react';
import { Dropdown } from 'react-bootstrap';
export default function SetIntersectionDropdown({ setSearch, setSetSearch, setQueryActive }) {
  const handleDropdownChange = (e) => {
    if (e.target.outerText === 'Set Search') {
      setQueryActive(false);
      setSetSearch(true);
    } else {
      setQueryActive(false);
      setSetSearch(false);
    }
  };
  return (
    <Dropdown>
      <Dropdown.Toggle variant="light" id="dropdown-basic">
        <b>{setSearch ? 'Set Search' : 'Intersection Search'}</b>
      </Dropdown.Toggle>

      <Dropdown.Menu>
        <Dropdown.Item onClick={handleDropdownChange}>Set Search</Dropdown.Item>
        <Dropdown.Item onClick={handleDropdownChange}>Intersection Search</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  );
}
