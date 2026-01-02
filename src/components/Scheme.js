import React from 'react'

function Scheme(props) {

  const {anneGen,babaGen,anneKan,babaKan,sonuc} = props;

  return (
    <div className="container">
        <div className="top">
            <div className="node">{anneGen}{anneKan}</div>
            <div className="node">{babaGen}{babaKan}</div>
        </div>

        <div className="line-top-bottom"></div>

        <div className="bottom">
          {
            sonuc.map((gen,index)=>(
              <div key={index} className='node'>{gen}</div>
            ))
          }
        </div>

    </div>
  )
}

export default Scheme