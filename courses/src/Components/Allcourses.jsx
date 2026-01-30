import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Course from './Course';
import base_url from '../Api/Service';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const Allcourses = () => {
  const [courses, setCourses] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'All Courses';
    getAllCoursesFromServer();
  }, []);

  const getAllCoursesFromServer = () => {
    axios.get(`${base_url}/courses`).then(
      (response) => {
        setCourses(response.data);
        toast.success('Courses loaded successfully');
      },
      (error) => {
        toast.error('Error loading courses');
        console.error(error);
      }
    );
  };

  const deleteCourseFromServer = (id) => {
    axios.delete(`${base_url}/courses/${id}`).then(
      () => {
        toast.success('Course deleted');
        setCourses((prev) => prev.filter((c) => c.id !== id));
      },
      (error) => {
        toast.error('Error deleting course');
        console.error(error);
      }
    );
  };

  const handleUpdateCourse = (course) => {
    navigate('/add-course', { state: course });
  };

  return (
    <div>
      <h1 className="text-center my-3">All Courses</h1>
      <p className="text-center">Below is a list of available courses.</p>

      {courses.length > 0 ? (
        courses.map((course) => (
          <Course
            key={course.id}
            course={course}
            onDelete={deleteCourseFromServer}
            onUpdate={handleUpdateCourse}
          />
        ))
      ) : (
        <p className="text-center">No courses available</p>
      )}
    </div>
  );
};

export default Allcourses;
