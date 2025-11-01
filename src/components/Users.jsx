import { use, useState } from "react";
import { Link } from "react-router";

const Users = ({usersPromise}) => {

  const initialUsers = use(usersPromise);
  const [users, setUsers] = useState(initialUsers);


  const handleAddUser = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    console.log(name, email);
    const newUser = { name, email };

    fetch("http://localhost:3000/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newUser),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("after saving user data", data);
        if (data.insertedID) {
            newUser._id = data.insertedId;
            const newUsers = [...users, newUser];
            setUsers(newUsers);
          alert("users added successfully");
          e.target.reset();
        }
      });
  };
  const handleDeleteUser = (id) => {
    console.log('delete', id)
    fetch (`http://localhost:3000/users/${id}`,{
      method: 'DELETE'
    })
    .then (res => res.json())
    .then (data => {
      console.log('after delete', data);
      if (data.deletedCount){
        alert('deleted successfully');
        const remaining = users.filter(user => user._id !== id);
        setUsers(remaining);
      }
    })
  }
  return (
    
    <div>
      <h3>Users: {users.length}</h3>
      <form onSubmit={handleAddUser}>
        <input type="text" name="name" id="" />
        <br />
        <input type="email" name="email" id="" />
        <br />
        <br />
        <input type="submit" value="add Users" />
        <br />
      </form>
      <p>-------------------------</p>
      <div>
        {users.map((users) => (
          <p key={users._id}>
            {users.name} : {users.email}
            <Link to={`/users/${users._id}`}>Details</Link>
            <Link to={`/update/${users._id}`}>Edit</Link>
            <button 
            onClick={ () => handleDeleteUser(users._id)}
            >x</button>
          </p>
        ))}
      </div>
    </div>
  );
};

export default Users;
