import './App.css';
import Card from './components/Card';
import GoodGirls from './imgs/GoodGirls.jpg';

function App() {

  
  return (

    <div className='App'>
      <Card
        imagem={GoodGirls}
        serie="Good Girls"
        genero="Comédia/Crime"
        ano="2018/2020"
        nota="7,7"
      />

      <Card
        imagem={GoodGirls}
        serie="outra serie"
        genero="Crime"
      />


    </div>

  );
}

export default App;
