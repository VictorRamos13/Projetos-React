import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Cabecalho from "./Components/Cabecalho";
import Secao from './Components/Secao';
import Rodape from './Components/Rodape';

const App = () => {
  return ( 
    <>
      <Cabecalho />
      <Secao />
      <Rodape />
    </>
   );
}
 
export default App;