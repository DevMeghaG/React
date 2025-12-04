import React from 'react'
import './Singleuserdata.css'
 import './Singleuserdata'
const Singleuserdata = ({singleData}) => {
   const{name,website,phone,company}=singleData;
  return (
    <div className='single-user'>
       <h1>{name}</h1>
       <p>{website}</p>
       <h3>{phone}</h3>
       <h4>company name:{company.name}</h4>
       <span>{company.catchPharse}</span>
    </div>
  )
}

export default Singleuserdata
 