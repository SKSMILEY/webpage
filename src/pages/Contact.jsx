import React from 'react'


   function Contact() {
  return (
    <div className="p-10 max-w-md mx-auto min-h-screen">
      <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
      <input className="border p-2 w-full mb-3" placeholder="Name" />
      <input className="border p-2 w-full mb-3" placeholder="Email" />
      <textarea
        className="border p-2 w-full mb-3"
        placeholder="Message"
      ></textarea>
      <button className="bg-blue-600 text-white px-6 py-2 rounded">
        Send Message
      </button>
    </div>
  );
}


  
export default Contact