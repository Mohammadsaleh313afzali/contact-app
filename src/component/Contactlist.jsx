import Contactitem from "./Contactitem";
import styles from "./Contactslist.module.css";
function Contactlist({contacts,deletehandler}) {

  return (
    <div className={styles.container}>
        <h3>Contactlist</h3>
        {contacts.length ? (     
          <ul className={styles. contacts}>
          {contacts.map((contact)=>(
          <Contactitem key={contact.id} data={contact} deletehandler={deletehandler}/>
            ))}
        </ul>
      ) :(
      <p className={styles.message}>No contact yet! </p> 
      )}

    </div>
  );
}

export default Contactlist;


