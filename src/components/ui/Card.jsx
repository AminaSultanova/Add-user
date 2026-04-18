import React from 'react';
import classes from './Card.module.css';

const Card = (props) => {
    return (
        //универсальный контейнер для обертки компонентов
        <div className={`${classes.card} ${props.className}`}>{props.children}</div>
    );
};

export default Card;