import React, { useState } from 'react';
import classes from './UserList.module.css';
import DeleteModal from './ui/DeleteModal';

const UserList = (props) => {
  //храним выбранного пользователя для удаления
  const [selectedUser, setSelectedUser] = useState(null);
  //открываем модальное окно
  const deleteHandler = (userName) => {
    setSelectedUser(userName);
  };
  //подтверждаем удаление
  const confirmDeleteHandler = () => {
    props.onDelete(selectedUser);
    setSelectedUser(null);
  };
  //отмена удаления
  const cancelDeleteHandler = () => {
    setSelectedUser(null);
  };

  return (
    <>
      <div className={classes.users}>
        <ul> {props.users.map((user) => (
            <li key={user.name}>{user.name} ({user.age} years)
            <button onClick={() => deleteHandler(user.name)}>Delete</button>
            </li>
          ))}
        </ul>
      </div>

      {selectedUser && (
        <DeleteModal
          onConfirm={confirmDeleteHandler}
          onCancel={cancelDeleteHandler}
        />
      )}
    </>
  );
};

export default UserList;