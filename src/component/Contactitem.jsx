import React from 'react'
import styles from "./contactitem.module.css"
function Contactitem({data :{id,name,lastname,email,phone},
deletehandler,
}){ 
  
  return (
               <li className={styles.item}>
              <p>{name} {lastname}</p>
              <p>
                <span></span>{email}
              </p>
              <p>
                <span></span>{phone}
              </p>
              <button onClick={()=>deletehandler(id)} >delet</button>
            </li>
  )
}

export default Contactitem