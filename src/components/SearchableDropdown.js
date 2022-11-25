import React, { useState } from 'react';
import { Form, Dropdown, Button } from "react-bootstrap";


// Custom Toggle and Menu components for React Bootstrap Dropdown
const CustomToggle = React.forwardRef(({ children, onClick }, ref) => (
    <Button
        ref={ref}
        onClick={(e) => {
            e.preventDefault();
            onClick(e);
        }}
    >
        {children}
        &#x25bc;
    </Button>
));
const CustomMenu = React.forwardRef(
    ({ children, style, className, 'aria-labelledby': labeledBy }, ref) => {
        const [searchValue, setSearchValue] = useState('');

        return (
            <div
                ref={ref}
                style={style}
                className={className}
                aria-labelledby={labeledBy}
            >
                <Form.Control
                    autoFocus
                    className="mx-3 my-2 w-auto"
                    placeholder="Type to filter..."
                    onChange={(e) => setSearchValue(e.target.value)}
                    value={searchValue}
                />
                <ul className="list-unstyled">
                    {React.Children.toArray(children).filter(
                        (child) =>
                            !searchValue || child.props.children.toLowerCase().startsWith(searchValue),
                    )}
                </ul>
            </div>
        );
    },
);


const SearchableDropdown = ({ value, handleValueChange, possibleValues }) => {

    return (
        <div className="SearchableDropdown">
            <Dropdown>
                <Dropdown.Toggle as={CustomToggle} id="dropdown-custom-components">
                    {value?.name}
                </Dropdown.Toggle>

                <Dropdown.Menu
                style={{ 
                    maxHeight: "20vh", 
                    overflowY: 'scroll'
                }}
                 as={CustomMenu}>
                    {possibleValues?.map((val, i) => {
                        return (
                            <Dropdown.Item key={val.name + i} eventKey={i} onClick={() => handleValueChange(val)}>{val.name}</Dropdown.Item>
                        )
                    })}
                </Dropdown.Menu>
            </Dropdown>
        </div>
    );
}

export default SearchableDropdown;
