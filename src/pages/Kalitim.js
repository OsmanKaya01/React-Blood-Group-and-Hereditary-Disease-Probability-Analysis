import React,{useEffect,useState} from 'react'
import Scheme from '../components/Scheme';


function Kalitim() {
  const [anneGen, setAnneGen] = useState("Xᴴ Xᴴ");
  const [babaGen, setBabaGen] = useState("Xᴴ Yᴴ");
  const [sonuc, setSonuc] = useState([]);
  const [hastaErkek, setHastaErkek] = useState(0);
  const [tasiyiciErkek, setTasiyiciErkek] = useState(0);
  const [saglikliErkek, setSaglikliErkek] = useState(0);
  const [hastaKiz, setHastaKiz] = useState(0);
  const [tasiyiciKiz, setTasiyiciKiz] = useState(0);
  const [saglikliKiz, setSaglikliKiz] = useState(0);

  useEffect(()=>{
    setHastaErkek(0)
    setSaglikliErkek(0)
    setTasiyiciErkek(0)
    setSaglikliKiz(0)
    setTasiyiciKiz(0)
    setHastaKiz(0)
  },[anneGen,babaGen])



  const analiz = (anneGen, babaGen)=>{
    const anneGenler = anneGen.split(" ");
    const babaGenler = babaGen.split(" ");
    let birleşikGenler = [];
    setHastaErkek(0)
    setSaglikliErkek(0)
    setTasiyiciErkek(0)
    setSaglikliKiz(0)
    setTasiyiciKiz(0)
    setHastaKiz(0)
    for(let i = 0; i<anneGenler.length;i++){
      for(let k = 0; k<babaGenler.length;k++){
        const birlesikGen = anneGenler[i] + " " + babaGenler[k]
        if(birlesikGen === "Xᴴ Xᴴ"){
          setSaglikliKiz(prev => prev + 1)
          debugger;
        }else if(birlesikGen === "Xᴴ Xʰ"){
          setTasiyiciKiz(prev => prev +1)
          debugger;
        }else if(birlesikGen === "Xʰ Xʰ"){
          setHastaKiz(prev => prev +1)
          debugger;
        }else if(birlesikGen === "Xᴴ Yᴴ"){
          setSaglikliErkek(prev => prev + 1)
          debugger;
        }else if(birlesikGen === "Xᴴ Yʰ"){
          setTasiyiciErkek(prev => prev +1)
          debugger;
        }else{
          setHastaErkek(prev => prev +1)
          debugger;
        }
        
        birleşikGenler.push(birlesikGen);
      }
    }
    return birleşikGenler;
  }

  return (
    <div className='kalitim'>
        <div className="head">
          <h1>Kalıtsal Hastalık Analizi</h1>
        </div>
        <div className="analiz">
          <div className="info">
            <div className="options">
              <label>Anne Geni: </label>
              <select value={anneGen} onChange={(e)=> setAnneGen(e.target.value)} name="anne">
                <option value="Xᴴ Xᴴ">Xᴴ Xᴴ</option>
                <option value="Xᴴ Xʰ">Xᴴ Xʰ</option>
                <option value="Xʰ Xʰ">Xʰ Xʰ</option>
              </select>
              <label>Baba Geni: </label>
              <select value={babaGen} onChange={(e)=> setBabaGen(e.target.value)} name="baba">
                <option value="Xᴴ Yᴴ">Xᴴ Yᴴ</option>
                <option value="Xᴴ Yʰ">Xᴴ Yʰ</option>
                <option value="Xʰ Yʰ">Xʰ Yʰ</option>
              </select>
            </div>
            
            <button onClick={() => setSonuc(analiz(anneGen,babaGen))} >Analiz Et</button>
            <div className="result">
              <label>Kızın Hasta Olma Olasılığı: {(hastaKiz)/4*100}%</label>
              <label>Kızın Taşıyıcı Olma Olasılığı: {(tasiyiciKiz)/4*100}%</label>
              <label>Kızın Sağlıklı Olma Olasılığı: {(saglikliKiz)/4*100}%</label>
              <label>Erkeğin Hasta Olma Olasılığı: {(hastaErkek)/4*100}%</label>
              <label>Erkeğin Taşıyıcı Olma Olasılığı: {(tasiyiciErkek)/4*100}%</label>
              <label>Erkeğin Sağlıklı Olma Olasılığı: {(saglikliErkek)/4*100}%</label>
            </div>
          </div>
          <Scheme anneGen={anneGen} babaGen={babaGen} sonuc={sonuc}/>
        </div>
    </div>
  )
}

export default Kalitim