import logo from './logo.svg';


import './App.css';
import AppRouters from './Routers/AppRouters';

function App() {
  return (
    <BrowserRouter>
    <div className="App">
      <AppRouters />
    </div>
    </BrowserRouter>
  );
}

export default App;
