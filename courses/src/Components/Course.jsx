// Course.jsx
import React from 'react';
import { Button } from 'reactstrap';

const Course = ({ course, onDelete, onUpdate }) => {
  return (
    <div className="card text-center my-2">
      <div className="card-body">
         <h5 className="card-title fw-bold">{course.id}</h5>
        <h5 className="card-title fw-bold">{course.title}</h5>
        <p className="card-text">{course.description}</p>
        <div className="d-flex justify-content-center gap-2">
          <Button color="danger" outline onClick={() => onDelete(course.id)}>
            Delete
          </Button>
          <Button color="warning" outline onClick={() => onUpdate(course)}>
            Update
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Course;
