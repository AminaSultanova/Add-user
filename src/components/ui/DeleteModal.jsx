import React, { Fragment } from 'react';
import ReactDOM from 'react-dom';
import Card from './Card';
import Button from './Button';
import classes from './ErrorModal.module.css';

const DeleteModal = (props) => {
  return (
    <Fragment>
      {/*портал для затемнения фона*/}
      {ReactDOM.createPortal(
        <div className={classes.backdrop} onClick={props.onCancel}/>,
        document.getElementById('backdrop-root')
      )}

      {/*портал для модального окна*/}
      {ReactDOM.createPortal(
        <Card className={classes.modal}>
          <header className={classes.header}>
            <h2>Deleting a user!</h2>
          </header>

          <main className={classes.content}>
            <p>Are you sure you want to delete?</p>
          </main>

          <footer className={classes.actions}>
            {/*подтверждение удаления*/}
            <Button onClick={props.onConfirm}>Yes</Button>

            {/*отмена удаления*/}
            <Button onClick={props.onCancel}>No</Button>
          </footer>

        </Card>,
        document.getElementById('modal-root')
      )}
    </Fragment>
  );
};

export default DeleteModal;