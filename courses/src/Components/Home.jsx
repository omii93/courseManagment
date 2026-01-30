import React, { useEffect } from 'react'
// import { Jumbotron, Button } from 'reactstrap';
const Home = () => {
useEffect(() => {
    document.title = "Home Page";   
}, []);

    return (
        <div className='container mt-5 text-center bg-light'>

            {/* <Jumbotron> */}
            <h1 className="">Hello, world!</h1>
            <p className="lead text-center">This is a simple hero unit, a simple Jumbotron-style component for calling extra attention to featured content or information.</p>
            <hr className="my-2" />
            <p>It uses utility classes for typography and spacing to space content out within the larger container.</p>
            <p className="lead">
            </p>


            {/* </Jumbotron> */}

            <div className='text-center'>
                <button className='btn btn-outline-primary'>My Button</button>
            </div>

        </div>
    )
}

export default Home;
