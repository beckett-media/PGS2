import React from 'react';
import Container from 'react-bootstrap/Container'

function Page({children}) {
    return (
        <Container fluid="md">
            {children}
        </Container>
    )
}

export default Page;
