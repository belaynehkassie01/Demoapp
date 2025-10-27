import React from 'react'
//import useState
import { useState } from 'react'


function Login(props) {

  //declare state variables for the form fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  //declare a a state variable to store the response from the backend
  const [responseMessage, setResponseMessage] = useState('');

  //write a function to handle the submission
  function handleSubmit(event) {
    event.preventDefault();
    //prepare the data to be sent to the backend
    const data = {
      email: email,
      password: password
    };
    //send the data to the server
    const apiUrl = 'http://localhost:4000/login';
    const requestOptions = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    };
    const response = fetch(apiUrl, requestOptions);
    response.then(res => res.json())
      .then(data => {
        setResponseMessage(data.message);
      if (data.status === 'success') {
        console.log(data.message);
        setResponseMessage(data.message);
      } else {
        console.log(data.message);
        setResponseMessage(data.message);
      }
      })
      .catch(error => 
        console.log(error));
  }

  return (
    <div>
      <div className='notice'><h1>{responseMessage}</h1></div>
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor='email'>Email: </label>
        <input  type='email' id='email' value={email} onChange={event => setEmail(event.target.value)} /><br />
        
        <label htmlFor='password'>Password: </label>
        <input type='password' id='password' value={password} onChange={event => setPassword(event.target.value)} /><br />
        <button type='submit'>Login</button>
      </form>
    </div>
  )
}

export default Login
