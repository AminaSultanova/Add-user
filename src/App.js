import { useState, Fragment } from 'react';
import './App.css';
import AddUser from './components/AddUser';
import UserList from './components/UserList';

function App() {
  //храним список пользователей
  const [users, setUsers] = useState([]);
  //добавляем нового пользователя в начало массива
  const addUserHandler = (userInfo) => {
   setUsers((prevUsers) => {
      return [userInfo, ...prevUsers];
   });
 };

 return (
   <Fragment>
    {/*передаем функцию добавления в форму*/}
      <AddUser onAdd={addUserHandler} />
      {/*передаем список пользователей в компонент списка*/}
      <UserList users={users} />
   </Fragment>
 );
}

export default App;