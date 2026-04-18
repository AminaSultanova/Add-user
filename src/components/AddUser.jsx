import React, { useState } from 'react';
import classes from './AddUser.module.css';
import Button from './ui/Button';
import Card from './ui/Card';
import ErrorModal from './ui/ErrorModal';

const AddUser = (props) => {
    //состояние для имени
    const [userName, setUserName] = useState('');
    //состояние для возраста
    const [userAge, setUserAge] = useState('');
    //состояние для ошибок
    const [error, setError] = useState(null);
    
    //обновляем имя при вводе
    const userNameChangeHandler = (e) => {
        setUserName(e.target.value);
    };
    //обновляем возраст при вводе
    const userAgeChangeHandler = (e) => {
        setUserAge(e.target.value);
    };
    
    //обработка отправки формы
    const submitHandler = (e) => {
        e.preventDefault();
        //проверка на пустой ввод
        if (userName.trim() === '') {
            setError({
                type: 'Empty',
                message: 'Your input is empty please fill the inputs'
            });
            return;
        }
        //проверка минимального возраста
        if (userAge < 5) {
            setError({
                type: 'Age restriction',
                message: 'The age of user must be above 5 years'
            });
            return;
        }
        
        //передаем данные в App
        props.onAdd({
            name: userName,
            age: userAge
        });
        
        //очищаем поля после добавления
        setUserName('');
        setUserAge('');
    };
    //закрытие модального окна
    const closeModal = () => {
        setError(null);
    };
    
    return (
        <>
            <Card className={classes.input}>
                <form onSubmit={submitHandler}>
                    <label htmlFor='name'>User name</label>
                    <input id='name' type='text' value={userName} onChange={userNameChangeHandler}/>
                    <label htmlFor='age'>Age</label>
                    <input id='age' type='number' value={userAge} onChange={userAgeChangeHandler}/>
                    <Button type='submit'>Add user</Button>
                </form>
            </Card>
            {/*показываем модалку только если есть ошибка*/}
            {error && (<ErrorModal error={error.type} message={error.message} onClose={closeModal}/>)}
        </>
    );
};

export default AddUser;