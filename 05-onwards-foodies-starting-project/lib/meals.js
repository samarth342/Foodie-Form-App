import sql from "better-sqlite3";
import fs from "node:fs";
import { buffer } from "node:stream/consumers";
import slugify from "slugify";
import xss from "xss";
const db = sql("meals.db");


export async function getMeals(){
    await new Promise((resolve)=>setTimeout(resolve,5000));
    return db.prepare('SELECT * FROM meals').all();
}

export function getMeal(slug){
   return db.prepare('SELECT * FROM meals WHERE slug = ?').get(slug);
}

export default async function savemeal(meal){
    // first of all in this we saved the meal data in the database except the image because it is a bad practice so image is stored in public folder 
    // and only image path is stored in database 
    // Now how to saved meal object in database
    // so to do this we first install slugify and xss : slugify converts the string into URL and xss only prevents from attacks 
    // now image is stored in file system so we have a feature from node and that is "fs" and there we use the attribute createwritestream, where we
    // give the path where the userimage is stored in png or jpeg 
    // now lets see how to do this 
    console.log(meal.title);
    meal.slug = slugify(meal.title,{lower:true});
    meal.instructions = xss(meal.instructions);

    // now the main work is to store the image in public folder or filesystem
    const extension = meal.image.name.split('.').pop();
    const filename= `${meal.slug}.${extension}`
    const stream=  fs.createWriteStream(`/public/images/${filename}`);
    const bufferedimage = await meal.image.arrayBuffer();
    stream.write(Buffer.from(bufferedimage),(err)=>{
       throw new Error('error for saving the data')
    })
  meal.image = `/images/${filename}`;
    db.prepare(`
        INSERT INTO meals
        (slug,title,image,summary,instructions,creator,creator_email)
        VALUES (
        @slug,
         @title,
         @image,
         @summary,
         @instructions,
         @creator,
         @creator_email 
        )
        `).run(meal);
}