import React, { Fragment, useEffect, useState } from 'react';
import { Button, Form, FormGroup, Input, Label } from 'reactstrap';
import axios from 'axios';
import base_url from '../Api/Service';
import { toast } from 'react-toastify';
import { useLocation } from 'react-router-dom';

const AddCourse = () => {
  const location = useLocation();
  const editingCourse = location.state || null;

  const [course, setCourse] = useState({
    id: '',
    title: '',
    description: ''
  });

  useEffect(() => {
    document.title = editingCourse ? 'Update Course' : 'Add Course';
    if (editingCourse) {
      setCourse(editingCourse);
    }
  }, [editingCourse]);

  const handleForm = async (e) => {
    e.preventDefault();

    if (!course.id || !course.title || !course.description) {
      toast.warn('All fields are required!');
      return;
    }

    if (editingCourse) {
      await updateCourse(course);
    } else {
      await addCourse(course);
    }
  };

  const addCourse = async (data) => {
    try {
      const response = await axios.post(`${base_url}/courses`, data);
      toast.success('Course added successfully!');
      setCourse({ id: '', title: '', description: '' });
    } catch (error) {
      toast.error('Failed to add course!');
      console.error(error);
    }
  };

  const updateCourse = async (data) => {
    try {
      const response = await axios.put(`${base_url}/courses`, data);
      toast.info('Course updated successfully!');
      setCourse({ id: '', title: '', description: '' });
    } catch (error) {
      toast.error('Failed to update course!');
      console.error(error);
    }
  };

  return (
    <Fragment>
      <div className='container'>
        <h1 className='text-center my-3'>{editingCourse ? 'Update' : 'Add'} Course</h1>

        <Form onSubmit={handleForm}>
          <FormGroup>
            <Label for='userId'>Course ID</Label>
            <Input
              type='text'
              id='userId'
              placeholder='Enter course ID'
              value={course.id}
              onChange={(e) => setCourse({ ...course, id: e.target.value })}
              disabled={!!editingCourse}
            />
          </FormGroup>

          <FormGroup>
            <Label for='title'>Title</Label>
            <Input
              type='text'
              id='title'
              placeholder='Enter title'
              value={course.title}
              onChange={(e) => setCourse({ ...course, title: e.target.value })}
            />
          </FormGroup>

          <FormGroup>
            <Label for='description'>Description</Label>
            <Input
              type='textarea'
              id='description'
              placeholder='Enter description'
              style={{ height: 150 }}
              value={course.description}
              onChange={(e) => setCourse({ ...course, description: e.target.value })}
            />
          </FormGroup>

          <div>
            <Button type='submit' color='primary'>
              {editingCourse ? 'Update' : 'Add'} Course
            </Button>
            <Button
              type='reset'
              className='mx-2'
              color='warning'
              onClick={() => setCourse({ id: '', title: '', description: '' })}
            >
              Clear
            </Button>
          </div>
        </Form>
      </div>
    </Fragment>
  );
};

export default AddCourse;
