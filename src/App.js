import logo from './logo.svg';
import './App.css';
import UserList from './UserList';
import axios from 'axios';
import { useEffect,useState } from 'react';

function App() {
  const [listOfUSer, setlistOfUSer] = useState([]);
  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users").then(res=>setlistOfUSer(res.data)).catch(error=>{ console.error(error);  setlistOfUSer([]);})
  //mistake : in react you should never assign an error message inside in a state you should create a state that focus on giving erro messge 
    return () => {
      
    }
  }, [])
  
  return (
    <div className="App">
      <UserList list={listOfUSer}/>

    </div>
  );
}

export default App;
