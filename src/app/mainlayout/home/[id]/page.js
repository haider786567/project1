import React from 'react'

const page =async ({params}) => {
    let {id} = await params;
    console.log(id);
    
  return (
    <div>
        <h1>hello this is common page</h1>
        <p>Parameter: {id}</p>
    </div>
  )
}

export default page
