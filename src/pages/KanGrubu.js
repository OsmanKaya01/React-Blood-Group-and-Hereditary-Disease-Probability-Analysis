import React, { useEffect, useState } from 'react'
import Scheme from '../components/Scheme'

function KanGrubu() {

  const [anneKan, setAnneKan] = useState("0 0");
  const [babaKan, setBabaKan] = useState("0 0");
  const [sonuc, setSonuc] = useState([]);
  const [sifirKanGrubu, setsifirKanGrubu] = useState(0);
  const [aKanGrubu, setAKanGrubu] = useState(0);
  const [bKanGrubu, setBKanGrubu] = useState(0);
  const [aBKanGrubu, setABKanGrubu] = useState(0);


  const analiz = (anneKan, babaKan) =>{
    const anneKanlar = anneKan.split(" ");
    const babaKanlar = babaKan.split(" ");
    let birlesikKanlar = [];
    setsifirKanGrubu(0);
    setAKanGrubu(0);
    setBKanGrubu(0);
    setABKanGrubu(0);
    for(let i = 0; i<anneKanlar.length;i++){
      for(let k = 0; k<babaKanlar.length;k++){
        const birlesikKan = anneKanlar[i] + " " + babaKanlar[k];
        if (birlesikKan === "0 0") {
          setsifirKanGrubu(prev => prev +1)
        }else if(birlesikKan === "A 0" || birlesikKan === "0 A" || birlesikKan === "A A"){
          setAKanGrubu(prev => prev +1)
        }else if(birlesikKan === "B 0" || birlesikKan === "0 B" || birlesikKan === "B B"){
          setBKanGrubu(prev => prev +1)
        }else{
          setABKanGrubu(prev => prev +1)
        }
        birlesikKanlar.push(birlesikKan);
      }
    }

    return birlesikKanlar;
  }

  useEffect(()=>{
    setsifirKanGrubu(0);
    setAKanGrubu(0);
    setBKanGrubu(0);
    setABKanGrubu(0);
  },[anneKan,babaKan])

  return(
    <div className='kan'>
      <div className="head">
          <h1>Kan Grubu Analizi</h1>
        </div>
        <div className="analiz">
          <div className="info">
            <div className="options">
              <label>Anne Kan Grubu: </label>
              <select value={anneKan} onChange={(e)=> setAnneKan(e.target.value)} name="anne">
                <option value="0 0">0</option>
                <option value="A 0">A</option>
                <option value="B 0">B</option>
                <option value="A B">AB</option>
              </select>
              <label>Baba Kan Grubu: </label>
              <select value={babaKan} onChange={(e)=> setBabaKan(e.target.value)} name="baba">
                <option value="0 0">0</option>
                <option value="A 0">A</option>
                <option value="B 0">B</option>
                <option value="A B">AB</option>
              </select>
            </div>
            
            <button onClick={() => setSonuc(analiz(anneKan,babaKan))} >Analiz Et</button>
            <div className="result">
              <label>Çocuğun 0 Kan Grubu Olma Olasılığı: {(sifirKanGrubu)/4*100}%</label>
              <label>Çocuğun A Kan Grubu Olma Olasılığı: {(aKanGrubu)/4*100}%</label>
              <label>Çocuğun B Kan Grubu Olma Olasılığı: {(bKanGrubu)/4*100}%</label>
              <label>Çocuğun AB Kan Grubu Olma Olasılığı: {(aBKanGrubu)/4*100}%</label>
            </div>
          </div>
          <Scheme anneKan={anneKan} babaKan={babaKan} sonuc={sonuc}/>
        </div>
    </div>
  )
}

export default KanGrubu