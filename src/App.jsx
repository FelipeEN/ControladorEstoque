import { useState, useEffect } from 'react'
import './App.css'

function App() {

  const [nomeProduto,setNomeProduto] = useState ('')
  const [valorUnitario, setValorUnitario] = useState ('')
  const [qtdProduto,setQtdProduto] = useState ('')
  const [estoqueMinProduto,setEstoqueMinProduto] = useState ('')
  

  const[mensagem,setMensagem] = useState('')

  const [produtos,setProdutos] = useState(()=>{
    const dadosProdutos = localStorage.getItem('produtos')

    return dadosProdutos ? JSON.parse(dadosProdutos) : []
  })
  
  useEffect(()=>{
    localStorage.setItem('produtos', JSON.stringify(produtos))} , [produtos])

  const precoNumber = Number(valorUnitario)
  const qtdProdutoNumber = Number(qtdProduto)
  const estoqueMinProdutoNumber = Number(estoqueMinProduto)


  function excluirProduto(id){
    const novaLista = produtos.filter((e)=>
      e.id !== id
    )

    setProdutos(novaLista)
  }

  function cadastrarProdutos(e){
    
      e.preventDefault()

    if(precoNumber <= 0){
      setMensagem('Insira um valor positivo')
      return
    }
    if (qtdProdutoNumber <= estoqueMinProdutoNumber){
      setMensagem('Quantidade para por estoque muita baixa')
      return
    }

    const listaProduto = {
      id : Date.now(),
      nome : nomeProduto,
      preco: precoNumber,
      quantdProduto:qtdProdutoNumber,
      estoqueMinProduto: estoqueMinProdutoNumber,
      aviso:false


    }

    setProdutos([
      ...produtos,
      listaProduto
    ])

    setNomeProduto('')
    setQtdProduto('')
    setEstoqueMinProduto('')
    setValorUnitario('')
    setMensagem('')
  }
//pra saber o valor total do estoque 
  const valorTotaldeEstoque = produtos.reduce(
    (total,produ) => total + (produ.preco * produ.quantdProduto), 0
  )



  function limparFormulario(){
   setNomeProduto('')
    setQtdProduto('')
    setEstoqueMinProduto('')
    setValorUnitario('')
    setMensagem('')
  }
   
  function venderProduto(id){

    const vendendoProduto = produtos.map((e)=>{
      if(e.id === id){
          if(e.quantdProduto <= 0){
            return e
          }

        const novaQtd = e.quantdProduto -1

        return{
          ...e,
          quantdProduto: novaQtd,
          aviso: novaQtd <= e.estoqueMinProduto
        }
      }

      
      
      return e
    })
    setProdutos(vendendoProduto)
  }
  
  return(
    <main>

      <div className='conteudo-principal'>
    <form onSubmit={cadastrarProdutos}>
              <h1>estoque-papelaria.</h1>
              <div>
                <label htmlFor="nome">Nome do Produto:</label>        
                <input 
                  id='nome'
                  type="text" 
                  value={nomeProduto}
                  onChange={(e)=>setNomeProduto(e.target.value)}
                />
              </div>
              
              <div>
                <label htmlFor="precoOG">Valor:</label>        
                <input 
                  id='precoOG'
                  type="number" 
                  value={valorUnitario}
                  onChange={(e)=>setValorUnitario(e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="plusQtdEstoque">Quantidade para por no estoque:</label>        
                <input 
                  id='plusQtdEstoque'
                  type="number" 
                  value={qtdProduto}
                  onChange={(e)=>setQtdProduto(e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="lessQtdEstoque">Quantidade minima que devera ter no estoque:</label>        
                <input 
                  id='lessQtdEstoque'
                  type="number" 
                  value={estoqueMinProduto}
                  onChange={(e)=>setEstoqueMinProduto(e.target.value)}
                />
              </div>

              {mensagem && (
                <p className='mensagem-erro'>
                  {mensagem}
                </p>
              )}
              <button
                type='submit'
              >
                por no estoque
              </button>

              <button
                type='button'
                onClick={limparFormulario}
              >
                Limpar Formulario
              </button>
              

          </form>

          {produtos.length!==0 && (
            <div className='qtdProdutosCadastrados'>
                <h3>Quantidades de Produtos Cadastrados</h3>
                <p>
                  {produtos.length}
                </p>

                <p>
                  <strong>Valor Total no Estoque</strong>
                  {valorTotaldeEstoque}
                </p>
            </div>
          )}

          {produtos.map((e)=>(
            e.aviso === true &&(
              <div>
                <p>
                  <strong>Produto:</strong>
                  {e.nome}
                </p>

                <p>
                  <strong>Aviso:</strong>
                  {e.quantdProduto} 
                  Estoque deste Produto está no Limite. 
                </p>
              </div>
            ) 

          ))}
        {produtos.length !== 0 && (
            <section className='caixa-ofertas'>
              <h2> Produtos em estoque</h2>
              <div className='lista-produtos'>
                  {produtos.map((e) =>{

                      const valorTotalProduto = e.quantdProduto * e.preco
                    return(
                       <div key ={e.id}>

                      
                      <p>
                        <strong>
                          Nome: 
                        </strong>
                        {e.nome}
                      </p>

                      <p>
                        <strong>
                          Preco:
                        </strong>
                        {e.preco.toLocaleString('pt-BR',{
                      style: 'currency',
                      currency: 'BRL'
                    })}

                      </p>

                          <p>
                            <strong>Quantidade no estoque</strong>
                            {e.quantdProduto}
                          </p>
                          <p>
                            <strong>Quantidade minima</strong>
                            {e.estoqueMinProduto}
                          </p>

                          <p>
                            <strong>Valor no Estoque do Produto</strong>
                            {valorTotalProduto}
                          </p>
                      <button
                        type='button'
                        onClick={() => excluirProduto(e.id)}
                      >
                        exluir
                      </button>


                      <button
                        type='button'
                        onClick={()=> venderProduto(e.id)}
                      >
                          vender
                      </button>
                    </div>
                    )
                 
                  })}
               </div>
            </section>
          )}
      </div>
     
   
      
    </main>
  )
}
export default App