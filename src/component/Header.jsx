import styes from "./Header.module.css";

 function Header() {
  return (
    <div className={styes.container}>
        <h1>contact App</h1>
        <p>
            <a href="http://botostart.ir"> botostart</a> | React.js Full course
        </p>
    </div>
  )
}


export default Header ;