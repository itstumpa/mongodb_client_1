import React from 'react';
import { useLoaderData } from 'react-router';

const UpdateUser = () => {
      const user = useLoaderData();
      console.log(user);


      const handleUpdateUser = (e)=>{
e.preventDefault();
const name = e.target.name.value;
const email = e.target.email.value;
console.log(name, email)
const updatedUser = {name, email}

fetch(`http://localhost:3000/users/${user._id}`, {
      method: 'PATCH',
      headers: {
            'content-type': 'application/json'
      },
      body: JSON.stringify(updatedUser)
})
.then(res => res.json())
.then(data => {
      // console.log(('afterr update', data))
       if(data.modifiedCount){
                    alert('user info updated')
                }
})
      }
      return (
            <div>
                 <h2> Edit a user</h2>
                  <form onSubmit={handleUpdateUser}>
        <input type="text" name="name" id="" defaultValue={user.name}/>
        <br />
        <input type="email" name="email" id="" defaultValue={user.email} />
        <br />
        <br />
        <input type="submit" value="update Users" />
        <br />
      </form>
            </div>
      );
};

export default UpdateUser;