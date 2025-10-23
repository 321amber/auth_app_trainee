import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const Login = () => {
     const [values, setValues] = useState({
            email: "",
            password: ""
        })
        const navigate = useNavigate();
    
        const handleChanges = (e)=>{
            setValues({...values, [e.target.name]:[e.target.value]});
        }

        const handleSubmit = async (e)=>{
            e.preventDefault();
            try{
                const res =await axios.post("http://localhost:3000/auth/login",values); 
                if(res.status === 201 ){
                    localStorage.setItem("token", res.data.token);
                    navigate('/');
                }
            }catch(error){
                console.log(error.message);             
            }
        }
    
  return (
     <div className="flex items-center justify-center min-h-screen bg-gray-100">
  <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-md">
    <form
     className="space-y-6"
     onSubmit={handleSubmit} >
    
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
        <input
          type="email"
          id="email"
          placeholder="Enter email..."
          name="email"
          onChange={handleChanges}
          className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
        <input
          type="password"
          id="password"
          placeholder="Enter password..."
          name="password"
          onChange={handleChanges}
          className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
      >
        Submit
      </button>
    </form>
  </div>
</div>
  )
}

export default Login
