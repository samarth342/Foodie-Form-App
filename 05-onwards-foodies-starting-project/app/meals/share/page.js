'use client';

import ImagePicker from '@/components/ImagePicker';
import classes from './page.module.css';
import submitForm from '@/lib/submitForm';


export default function Sharepage(){
    return(
        <>
        <header className={classes.header}>
          <h1>
            share your <span className={classes.highlight}>favourite meal</span>
          </h1>
          <p>or any other meal that needs sharing</p>
        </header>

        <main className={classes.main}>
        <form className={classes.form} action={submitForm}>
            <div className={classes.row}>
                <label htmlFor="name">Your Name</label>
                <input type="text" id="name" name="creator" />

                <label htmlFor="email">Your Email</label>
                <input type="text" id="email" name="creator_email"/>
            </div>

            <div>
            <label htmlFor="title">Title</label>
            <input type="text" id="title" name="title"/>
            </div>

            <label htmlFor="summary">Short Summary</label>
            <input type="text" id="summary" name="summary"/>

            <label htmlFor="instructions">Instructions</label>
            <input type="text" id="instructions" height={100} name="instructions"/>

            <ImagePicker label="Your image" name="Your image" />

            <p>
              <button type='submit'>
                Submit
              </button>
            </p>
        </form>
        </main>

        </>
    );
};