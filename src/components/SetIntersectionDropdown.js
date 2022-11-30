import { Dropdown } from 'react-bootstrap';

export default function SetIntersectionDropdown({ searchType, setSearchType }) {
  const handleChange = (value) => {
    setSearchType(value);
  };

  return (
    <Dropdown>
      <Dropdown.Toggle variant="light" id="dropdown-basic">
        <b>{searchType === 'set' ? 'Set Search' : 'Intersection Search'}</b>
      </Dropdown.Toggle>

      <Dropdown.Menu>
        <Dropdown.Item onClick={() => handleChange('set')}>Set Search</Dropdown.Item>
        <Dropdown.Item onClick={() => handleChange('intersection')}>Intersection Search</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  );
}
