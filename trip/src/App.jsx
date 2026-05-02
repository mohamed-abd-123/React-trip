import { useState } from "react";

const initialItems = [
  { id: 1, description: "Passports", quantity: 2, packed: true },
  { id: 2, description: "Socks", quantity: 12, packed: false },
  { id: 3, description: "charger", quantity: 1, packed: true },
  { id: 4, description: "Computer", quantity: 5, packed: false },
  { id: 5, description: "T-shirt", quantity: 12, packed: false },
  { id: 6, description: "shoes", quantity: 12, packed: true },
];

//  export default function App() {
//   return (
//     <div className="App">
//       <Logo />
//       <Form />
//       <PackingList />
//       <Stats />
//     </div>
//   );
// }

// function Logo() {
//   return <h1>🌴 Far Away 💼</h1>;
// }

// function Form() {
//   const [description, setDescription] = useState("");
//   const [quantity, setQuantity] = useState(0);

//   function handleSubmit(e) {
//     e.preventDefault();
//     console.log("test");
//   }

//   return (
//     <form className="add-form" onSubmit={handleSubmit}>
//       <h3>What do you need for your 🥰 trip ?</h3>
//       <select value={quantity}  onChange={(e) => {

//           setQuantity(Number(e.target.value))}}>
//         {Array.from({ length: 20 }, (_, i) => i + 1).map((num) => (
//           <option key={num} value={num}

//           >
//             {num}
//           </option>
//         ))}
//       </select>

//       <input
//         type="text"
//         placeholder="item..."
//         value={description}
//         onChange={(e) => {
//           // console.log(e);
//           setDescription(e.target.value);
//         }}
//       />
//       <button>Add</button>
//     </form>
//   );
// }

// function PackingList() {
//   return (
//     <div className="list">
//       <ul>
//         {initialItems.map((ele) => (
//           <Item ele={ele} key={ele.id} />
//         ))}
//       </ul>
//     </div>
//   );
// }

// function Item({ ele }) {
//   return (
//     <li>
//       <span style={ele.packed ? { textDecoration: "line-through" } : {}}>
//         {ele.quantity} {ele.description}
//       </span>
//       <button>❌</button>
//     </li>
//   );
// }

// function Stats() {
//   return (
//     <footer className="stats">
//       <em>💼 You have x items on your list , and you already packed X (X%)</em>
//     </footer>
//   );
// }

function App() {
  return (
    <div>
      <Logo />
      <Form />
      <PackingList />
      <Stats />
    </div>
  );
}
function Form() {
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [items, Setitems] = useState([]);

for(let i = 1; i <= 100; i++){
  if(i % 3 === 0 && i % 5 === 0){
    console.log("FizzBuzz")
  }else if(i % 3 === 0){
    console.log("Fizz")
  }else if(i % 5 === 0){
    console.log("Buzz")
  }else{
    console.log(i)
  }
}

  function handleadditems(item) {
    Setitems((items) => [...items, item]);
  }
  function handleSubmit(e) {
    e.preventDefault();
    console.log("test");
    if (!description) return;
    const newItem = {
      description,
      quantity,
      packed: false,
      id: Date.now(),
    };
    handleadditems(newItem);
    setDescription("");
    setQuantity(1);
    console.log(newItem);
  }
  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h3>What do you need for your 🥰 trip ?</h3>
      <select
        value={quantity}
        onChange={(e) => {
          setQuantity(Number(e.target.value));
        }}
      >
        {Array.from({ length: 20 }, (_, i) => i + 1).map((num) => (
          <option key={num} value={num}>
            {num}
          </option>
        ))}
      </select>
      <input
        type="text"
        value={description}
        placeholder="item....."
        onChange={(e) => {
          // console.log(e.target)
          setDescription(e.target.value);
        }}
      />
      <button>Add</button>
    </form>
  );
}
function Logo() {
  return <h1>🌴 Far Away 💼</h1>;
}
function PackingList() {
  return (
    <div className="list">
      <ul>
        {initialItems.map((ele) => {
          return <Item ele={ele} key={ele.id} />;
        })}
      </ul>
    </div>
  );
}
function Item({ ele }) {
  return (
    <li>
      <span style={ele.packed ? { textDecoration: "line-through" } : {}}>
        {ele.description}
      </span>
      <button>❌</button>
    </li>
  );
}
function Stats() {
  return (
    <footer className="stats">
      <em>💼 You have x items on your list , and you already packed X (X%)</em>
    </footer>
  );
}
export default App;
