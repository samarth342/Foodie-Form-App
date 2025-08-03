'use server';

import { redirect } from "next/dist/server/api-utils";
import savemeal from "./meals";


export default async function submitForm(formData){
  const meal={
    title:formData.get.title,
    summary:formData.get.summary,
    image: formData.get.image,
    creator:formData.get.creator,
    creator_email:formData.get.creator_email,
    instructions:formData.get.instructions
  };
  console.log(meal);
  await savemeal(meal);
  redirect("/meals");
}