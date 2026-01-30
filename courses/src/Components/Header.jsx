import React from 'react';
import { Container } from 'reactstrap';

function Header() {
  return (
    <header className="bg-secondary  text-white p-3 border-bottom shadow">
      <Container className="text-center">
        <h1 className="fw-bold mb-2">Welcome to Our Course Application</h1>
        <p className="lead mb-0">
          Manage your courses easily — add, update, and view them all in one place!
        </p>
      </Container>
    </header>
  );
}

export default Header;
