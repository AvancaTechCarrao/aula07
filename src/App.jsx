import './App.css'; 
 
function App() { 
  return ( 
    <div className="pagina"> 
      <header className="cabecalho"> 
        <h1>Curso Fácil</h1> 
        <p>Uma plataforma fictícia de cursos rápidos para iniciantes.</p> 
      </header> 
 
      <main className="conteudo"> 
        <section className="destaque"> 
          <h2>Aprenda tecnologia do zero</h2> 
          <p> 
            Nossos cursos são pensados para quem está começando e precisa 
            aprender passo a passo. 
          </p> 
        </section> 
 
        <section className="secao"> 
          <h2>Categorias</h2> 
          <ul> 
            <li>Frontend</li> 
            <li>Programação</li> 
            <li>Banco de dados</li> 
          </ul> 
        </section> 
      </main> 
    </div> 
  ); 
} 
 
export default App; 