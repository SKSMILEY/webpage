import React from 'react'
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav class="bg-blue-600 text-white p-4 font-bold flex justify-between gap-3 " >
      <h1 class="text-xl ">Agri</h1>
      <div class="space-x-4">
        <Link to={"/"}>Home</Link>
         <Link to={"/About"}>About</Link>
          <Link to={"/Contact"}>Contact</Link>
      </div>

    </nav>
   
  )
}

export default Navbar;