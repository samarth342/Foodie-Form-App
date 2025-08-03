import Image from 'next/image';
import React, { useRef, useState } from 'react'
import classes from './image-picker.module.css';

 function ImagePicker({label,name}){
    const [currsrc,setcurrsrc]=useState("");
    const imageref = useRef();

    function clickhandler(){
        imageref.current.click();
    }
    function changeHandler(evt){
        const file = evt.target.files[0];

        // to convert file into source id of image
        const filereader = new FileReader();
        filereader.onload=()=>{
           setcurrsrc(filereader.result);
        }
        filereader.readAsDataURL(file);
    }
  return (
    <div className={classes.picker}>
       <label htmlFor={name}> {label}</label>
       <div>
        <div className={classes.preview}>
        <Image src={currsrc} alt="Description" width={500} height={500} fill/>
        </div>
         <input 
         type="file"
         accept=''
         id={name}
         onChange={changeHandler}
         ref={imageref}
         className={classes.controls}
         />

        <button type="button" onClick={clickhandler}>
            Pick a Image
        </button>
       </div>
    </div>
  )
}


export default ImagePicker