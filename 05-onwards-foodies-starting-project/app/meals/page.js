import Link from "next/link";
import classes from './/page.module.css'
import Mealgrid from "@/components/Mealgrid";
import { getMeals } from "@/lib/meals";
import { Suspense } from "react";


async function Meals(){
    const meals = await getMeals();
     return <Mealgrid meals={meals} /> 
}
export default async function Mealpage(){
    return (
        <div>
            <header className={classes.header}>
                <h1>
                    Delecious meal created <span
                    className={classes.highlight}>by you</span>
                </h1>
                <p>
                    Choose it your favourite recipe and cook it yourself ,it is easy and simple
                </p>
                <p className={classes.cta}>
                    <Link href="/meals/share">
                     Share your meal 
                    </Link>
                </p>
            </header>
            
            <main className={classes.main}>
                <Suspense fallback={<p className={classes.loading}> Fetching data....</p>}>
                 <Meals/>
                </Suspense>
            </main>
        </div>
    );

};