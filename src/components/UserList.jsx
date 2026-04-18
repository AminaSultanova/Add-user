import React from 'react';
import classes from './UserList.module.css';

const UserList = (props) => {
    return (
    <div className={classes.users}>
        <ul>
            {/*выводим пользователей через map*/}
            {props.users.map(user => (
                <li key={user.name}>{user.name} ({user.age} years)</li>
         ))}
      </ul>
   </div>
 );
};

export default UserList;