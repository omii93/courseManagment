import React from 'react';
import './App.css';
import { Col, Container, Row } from 'reactstrap';
import { ToastContainer, toast, Bounce } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Home from './Components/Home';
import Allcourses from './Components/Allcourses';
import AddCourse from './Components/AddCourse';
import Header from './Components/Header';
import Menus from './Components/Menus';

function App() {

  const btnHandle = () => {
    toast.success('This is a success message', {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      theme: "colored",
      transition: Bounce,
    });
  };

  return (
    <Router>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        transition={Bounce}
      />

      <Container fluid className="p-0">
        {/* ✅ App Header */}
        <Header />

        <Row className="g-0 border" style={{ minHeight: '100vh' }}>
          {/* ✅ Sidebar */}
          <Col md={3} className="border-end p-4 bg-white">
            <Menus />
          </Col>

          {/* ✅ Main Content */}
          <Col md={9} className="bg-light p-4">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/add-course" element={<AddCourse />} />
              <Route path="/view-courses" element={<Allcourses />} />
            </Routes>
          </Col>
        </Row>
      </Container>
    </Router>
  );
}

export default App;
