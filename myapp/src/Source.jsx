import React from 'react'

const Source = (props) => {
  return (

    <div>
      <h1>{props.student}</h1>
      <h1>{props.age}</h1>
      <h1>{props.dept}</h1>
      <h1>{props.year}</h1>
      <h1>{props.father}</h1>
      <h1>{props.college}</h1>
      <h1>{props.place}</h1>
      <h1>{props.email}</h1>
      <h1>{props.mobile}</h1>
    </div>
  );
}

export default Source;