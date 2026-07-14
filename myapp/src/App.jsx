import './App.css'

function App() {
  // let name ='shiljith'
  // const user ={
  //   username : 'riya',
  //   city : 'calicut'
  // }

  // condition rendering ? : ,&&
  // let is_Loggedin =true
  // let is_Active =true
  const fruits =['apple ', 'banana', 'kiwi', 'orange']
  const user =[
    {name:'shiljith',city:'calicut', pin:6788},
    {name:'riya',city:'tvm', pin:6700},
    {name:'liya',city:'calicut', pin:6708},
    {name:'shekil',city:'kannur', pin:8588},
    
  ]
  return (
<>
{/* <h1>
  react js
</h1> */}
{/* <h1>my name is {name}</h1>
<h1>username:{user.username} <br /> and my city is {user.city}</h1>
<p>{is_Loggedin ? 'Welcome' : 'Please loggin'}</p>
{is_Active && <p>now continue process</p>} */}
<h1 style={{color:'red' , backgroundColor : 'yellow'}}>fruits List</h1>


<ul>
  {fruits.map((item,index)=>(
    <li key={index}>
      {item}
    </li>
  ))}
</ul>
<h1 className="text">Users List</h1>
<ul>
  {user.map((item,index)=>(
    <li key={index}>
      <p>Name : {item.name}</p>
      <p>City : {item.city}</p>
      <p>Pin : {item.pin}</p>
      <br />
    </li>
  ))}
</ul>


</>



  )
}
export default App
