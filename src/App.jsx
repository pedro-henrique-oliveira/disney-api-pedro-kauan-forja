import { useState, useEffect } from 'react'
import { Card } from './components/card'
import s from './App.module.css'
import { api } from './api/api'


function App() {
  const [data, setData] = useState([])
  const [searchPage, setsearchPage] = useState("")
  const [searchName, setsearchName] = useState("")
 

  useEffect(() =>{
    api.get(`/characters/?name=${searchName}&page=${searchPage}`).then((response) => {
      setData(response.data.data)
      console.log(response.data.data)
    }).catch((error) => {
      console.error("ERRO AO PROCURAR API", error)
    })
  }, [searchName, searchPage])


  return (
    <>

    <main>
      <div className={s.input}>
      <input type="text" value={searchPage} onChange={(e) => setsearchPage(e.target.value)} placeholder={'1/197'}/>
      <input type="text" value={searchName} onChange={(e) => setsearchName(e.target.value)} placeholder={'Procure um personagem'}/>
      </div>
      <div className={s.wrapCard}>
        {data.map ((item, index) => {
          return(
            <div key={index}>
              <Card imageUrl={item.imageUrl} name={item.name} />
            </div>
          )
        }

        )}

      </div>
    </main>
    </>
    
  )
}


export default App
