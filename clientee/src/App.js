
import { Route, Routes } from 'react-router-dom';
import './App.css';
import NavContact from './Composant/NavContact';
import Home from './Composant/Home';
import ListContact from './Composant/ListContact';
import AddContact from './Composant/AddContact';
import EditCard from './Composant/EditCard';

function App() {
  return (
 <div>
<NavContact/>
<Routes>
  <Route path='/' element={<Home/>}></Route>
  <Route path='/ListContact' element={<ListContact/>}></Route>
  <Route path='/AddContact' element={<AddContact/>}></Route>
  <Route path='/EditCard/:id' element={<EditCard/>}></Route>
</Routes>

</div>
  );
}

export default App;
