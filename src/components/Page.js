import React from 'react';
import Container from 'react-bootstrap/Container';

function Page({ children }) {
  return <div fluid="md" className="w-100 h-100 d-flex" style={{"flex-direction":"column"}}>{children}</div>;
}

export default Page;
