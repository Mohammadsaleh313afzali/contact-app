import React, { useState } from 'react'

import Contactlist from './Contactlist';


import inputs from '../constans/inputs';
import { v4 } from 'uuid';

import styles from "./Contacts.module.css"


 function Contacts() {
    const[contacts, setcontacts]=useState([]);
    const[alert,setAlert]=useState("")
    const[contact,setcontact]=useState({
      id:"",
      name:"",
      lastname :"",
      email:"",
      phone :""

    });
   const changehandler=(event)=>{
const name = event.target.name;
const value= event.target.value;
setcontact((contact)=>({...contact,[name]:value}))
   };

    const contacthandler =()=>{
      if(!contact.name ||
        !contact.email ||
        !contact.lastname ||
        !contact.phone){
        setAlert(
          "plaes egane"
        )
        return;
      
      }
     setAlert("");
     const nwecontact ={...contact, id: v4()}
     setcontacts((contacts)=>[...contacts,nwecontact])
     setcontact({
       name:"",
       lastname :"",
       email:"",
       phone :""

    })
    };
    const deletehandler = (id) =>{
      const newcontacts = contacts.filter((contact)=>contact.id !== id);
      setcontacts(newcontacts);
    }
  return (
    <div className={styles.container}>
      <div className={styles.form}>
      {
        inputs.map((input,index) =>(
        <input 
             key={index}
             type={input.type}
             placeholder={input.placeholder}
             name={input.name}
             value={contact[input.name]}
             onChange={changehandler}
             />))
      }
        
            <button onClick={contacthandler}>Add contact</button>
        </div>
        <div className={styles.alert}>{alert&& <p>{alert}</p>}</div>
       <Contactlist  contacts={contacts} deletehandler={deletehandler}/>
    </div>
  )
}


export default Contacts;

