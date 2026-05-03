import { useState } from "react";

const items = [
  {
    id: 1,
    question: "Where are these chairs assembled ?",
    answer:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eveniet ipsam esse tempore quam officiis commodi? Doloribus repellendus deserunt nemo harum.",
  },
  {
    id: 2,
    question: "How long do I have to return my chair ?",
    answer:
      "You have 30 days to return your chair as long as it is in perfect condition.",
  },
  {
    id: 3,
    question: "Do you ship to countries outside the EU ?",
    answer: "Yes, we ship worldwide. Shipping costs depend on your location.",
  },
];

function Challange() {
  return (
    <div>
      <Nom />
      
    </div>
  );
}
function Nom() {
  return(
  <div>
      {items.map((ele)=>{
          return <Answer ele={ele}/>
      })}
    
  </div>
  )
}
function Answer({ ele }) {
  const [clic, SetClic] = useState(false); 
  
  function verif() {
    SetClic((clic) => !clic);
  }

  return (
    <div className="card" onClick={verif}>
      <div className="div">
        <span style={{ color : clic ? "red" :""}}>{ele.id}</span>
        <p style={{ color : clic ? "red" :""}}>{ele.question}</p>
        <span style={{ color : clic ? "red" :""}}>{clic ? "-" : "+"}</span> 
      </div>

      {clic && <p>{ele.answer}</p>} 
    </div>
  );
}
export default Challange