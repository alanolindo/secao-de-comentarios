import { useState } from "react";
import { AiOutlineLike, AiOutlineDislike } from "react-icons/ai";
import { Lista } from "./lista";
import "./style.css";
import { MdDelete } from "react-icons/md";
import { BiSolidMessageSquareEdit } from "react-icons/bi";
import { TiDelete } from "react-icons/ti";

function App() {

  const [text, setText] = useState('')
  const [editIndex, setEditIndex] = useState(null);
  const [editText, setEditText] = useState('');

  // inicializa os likes e dislikes de cada item
  const [dados, setDados] = useState(
    Lista.map(item => ({ ...item, like: 0, deslike: 0 }))
  );

  function curtir(index) {
    const novaLista = dados.map((item, i) =>
      i === index ? { ...item, like: item.like + 1 } : item
    );
    setDados(novaLista);
  }

  function descurtir(index) {
    const novaLista = dados.map((item, i) =>
      i === index ? { ...item, deslike: item.deslike + 1 } : item
    );
    setDados(novaLista);
  }

  function adcComentario(){
 if (!text.trim()) return; // Não adiciona vazio

    const novoComentario = {
      nome: 'Antonio Jorge',   // Valor fixo ou pode vir de outro input
      texto: text,
      avatar: "/assets/Boy Avatar.png",
      like: null,
      deslike: null 
    };

    setDados([...dados, novoComentario])
    setText('')
  }

  //função para editar comentário 

  function editComentario(index){
dados.map((_,i)=>{
  if(i===index){
    setEditIndex(index)
  }
})
  }

  function adcComentEdit(){
 const updatedComentarios = dados.map((item, index) => {
      if (index === editIndex) {
        return { ...item, texto: editText }; // Atualiza o texto do comentário
      }
      return item;
    });

    setDados(updatedComentarios);
    setEditIndex(null); // Reseta o estado do índice de edição
    setEditText(""); // Limpa o campo de input
  }

  function excluirComentario(index) {
    const coment = dados.filter((_, i) => i !== index);
    setDados(coment);
  }

 
  return (
    <div>
      <h1 className="Titulo">Comentarios</h1>
      {dados.map((item, index) => (
        editIndex === index ?
        <div className="enviar">
        <TiDelete className="exit"onClick={()=>setEditIndex(null)}/>
      <input placeholder="Escreva o seu comentário" onChange={e=> setEditText(e.target.value)} value={editText} />
      <button onClick={adcComentEdit}>Enviar</button>
      </div>
      :
        <div className="container" key={index}>
          <img src={item.avatar} alt={item.nome} className="avatar" />
          <div>
            <h3>{item.nome}</h3>
            <p>{item.texto}</p>
            <div className="like">
              <AiOutlineLike onClick={() => curtir(index)} /> {item.like}
              <AiOutlineDislike onClick={() => descurtir(index)} /> {item.deslike}
            </div>
            <div className="edit">
              <BiSolidMessageSquareEdit className="icone" onClick={()=>editComentario(index)}/>
              <MdDelete className="icone" onClick={()=>excluirComentario(index)}/>
            </div>
            
          </div>
        </div> 
      ))}
      <div className="enviar">
      <img src={'/assets/Boy Avatar.png'} alt={'Boy Avatar'} className="avatar"/>
      <input placeholder="Escreva o seu comentário" onChange={e=> setText(e.target.value)} value={text}/>
      <button onClick={adcComentario}>Enviar</button>
      </div>
    </div>
  );
}

export default App;
