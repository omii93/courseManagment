import React from 'react';
import { Link } from 'react-router-dom';
import { ListGroup, ListGroupItem } from 'reactstrap';

const Menus = () => {
  return (
    <div>
      <ListGroup>
        <ListGroupItem tag={Link} to="/" action>
          Home
        </ListGroupItem>
        <ListGroupItem tag={Link} to="/add-course" action>
          Add Courses
        </ListGroupItem>
        <ListGroupItem tag={Link} to="/view-courses" action>
          View Courses
        </ListGroupItem>
        <ListGroupItem tag={Link} to="/about" action>
          About
        </ListGroupItem>
        <ListGroupItem tag={Link} to="/contact" action>
          Contact Us
        </ListGroupItem>
      </ListGroup>
    </div>
  );
};

export default Menus;
