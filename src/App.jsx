import React from 'react'
import { useState, useMemo } from 'react'

const fruits = ['Apple', 'Banana', 'Mango', 'Avocado', 'Blueberry'];

function App() {
  const [query, setQuery] = useState('');
  const [count, setCount] = useState(0);

  const handleSearch = (e) => setQuery(e.target.value);
  const handleClick  = () => setCount(c => c + 1);

  
  const filtered = fruits.filter(f =>
    f.toLowerCase().includes(query.toLowerCase())
  );
  console.log('Filtering...');

//   const filtered = useMemo(() => {
//   console.log('Filtering...'); 
//   return fruits.filter(f =>
//     f.toLowerCase().includes(query.toLowerCase())
//   );
// }, [query]);

  return (
    <div>
      <h1>Search Fruits</h1><hr />
      <input placeholder="Search..." onChange={handleSearch} />
      <ul>{filtered.map(f => <li>{f}</li>)}</ul>
      <button onClick={handleClick}>Clicks: {count}</button>
    </div>
  );
}

export default App