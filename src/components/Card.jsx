
function Card(props){
    
    function mensagem(){
        alert("Obrigado pela curtida!")
        alert("Você curtiu a série: " + props.serie)
    }

    return(
        <div className="card">
            <img src={props.imagem} alt="Foto da série"/>
            <h1>série: {props.serie}</h1>
            <p> Gênero: {props.genero} </p>
            <p> Ano: {props.ano}</p>
            <p> Nota: {props.nota}</p>
            <button onClick={mensagem}>Curtir</button>
        </div>
    );
}

export default Card;