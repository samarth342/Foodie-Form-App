import Image from "next/image";
import classes from './page.module.css'
import { getMeal } from "@/lib/meals";
export default function MealDetails({params}){
    const meal = getMeal(params.mealslug);
    return(
        <>
        <header className={classes.header} >
            <div className={classes.image}>
                <Image src={meal.image} alt={meal.title} fill/>
            </div>
            <div className={classes.headerText}>
                <h1>{meal.title}</h1>
                <p className={classes.creator}>
                    by <a href={`mail to : ${'EMAIL'}`}>{meal.creator_email}</a>
                </p>
                <p className={classes.summary}>{meal.summary}</p>
            </div>
        </header>
        <main>
            <p className={classes.instructions} dangerouslySetInnerHTML={{
                __html:meal.instructions,
            }}></p>
        </main>
        </>
    )
};
