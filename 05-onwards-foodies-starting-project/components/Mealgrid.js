import React from 'react'
import Mealitem from './Mealitem';
import classes from './meals-grid.module.css';

  function Mealgrid({meals}){
  return (
    <div className={classes.meals}>
        {
            meals.map((meal)=>{
                return <Mealitem key={meal.id} {...meal}/>
            })
        }
    </div>
  )
}


export default Mealgrid;