import React from "react";
const Class1 = () =>
{
  const name = "Mubin";
  const isLoggedin = true;
  const items = ["React","JavaScript","CSS",]

return (

    <div>
         <h2> Welcome {name}</h2>
         <p>{isLoggedin ? "Logged In" : "Please Log in"}</p>
 <ul>
         {items.map ((item,index)=> (

        <li key= {index}>{item}</li>
         ))}

 </ul>




    </div>

)


};

export default Class1;