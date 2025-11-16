import React from 'react';
import { Navbar as BSNavbar, Container } from 'react-bootstrap';

const Navbar = () => {
  return (
    <BSNavbar bg="primary" variant="dark" expand="lg">
      <Container>
        <BSNavbar.Brand href="#home">
          Toolbox
        </BSNavbar.Brand>
      </Container>
    </BSNavbar>
  );
};

export default Navbar;
