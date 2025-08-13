import { useState } from 'react'
import TextField from '@mui/material/TextField';
import './App.css'
import { Button, Stack } from '@mui/material';


function App() {
  const [amount, setAmount] = useState("")
  const [rate, setRate] = useState("")
  const [year, setYear] = useState("")

  const [interest, setInterest] = useState(0)

  const [invalidAmount,setinvalidAmount]= useState(false)
  const [invalidInterest,setinvalidInterest]= useState(false)
  const [invalidyear,setinvalidYear]= useState(false)
  console.log(amount,rate,year);
  
  const validRegExp=/^[0-9]*\.?[0-9]+$/

  const validateInput=(e)=>{

    const value=e.target.value
    const name=e.target.name

    if (name=='Pamount'){
      setAmount(value)
    }
    else if (name=='InterestR'){
      setRate(value)
    }
    else{
      setYear(value)
    }

    if(validRegExp.test(value) || value==""){
      if(name=='Pamount'){
        setinvalidAmount(false)
      }
      if(name=='InterestR'){
        setinvalidInterest(false)
      }
      else{
        setinvalidYear(false)
      }
    }

    else{
      if(name=='Pamount'){
        setinvalidAmount(true)
      }
      else if(name=='InterestR'){
        setinvalidInterest(true)
      }
      else{
        setinvalidYear(true)
      }
    }
  }

  const handleReset=()=>{

    setAmount("")
    setRate("")
    setYear("")
    setInterest(0)
    setinvalidAmount(false)
    setinvalidInterest(false)
    setinvalidYear(false)

  }

const handleCalculate=()=>{
  if(amount&&rate&&year){
    setInterest((parseFloat(amount)*parseFloat(rate)*parseFloat(year))/100)
  }
  else{
    alert("Please sill the form completely")
  }
}

  return (
    <>
    <div className='bg-dark d-flex align-items-center justify-content-center rounded 'style={{minHeight:'100vh'}}>

     <div className='bg-white p-4 m-5 w-50 rounded'>
      <h1 style={{fontFamily: "barlow condensed"}}>Simple Interest Calculator</h1>
      <p style={{fontFamily: "barlow condensed"}}>Calculate Your Simple Interest Easily</p>

     <div className=' p-3  bg-warning text-center text-light rounded'>
      <h1>₹ {interest}</h1>
      <h2>Total Simple Interest</h2>
    </div>

     <form className='my-3'>
      <TextField value={amount} name='Pamount' onChange={(e)=>validateInput(e)} className='w-100 mt-3' id="outlined-basic" label="Amount" variant="outlined" />
      {invalidAmount &&
        <p className='text-danger fw-bold'>Invalid Amount</p>}

      <TextField value={rate} name='InterestR' onChange={(e)=>validateInput(e)} className='w-100 mt-3' id="outlined-basic" label="Interest" variant="outlined" />
      {invalidInterest &&
        <p className='text-danger fw-bold'>Invalid Interst</p>}

      <TextField value={year} name='Time' onChange={(e)=>validateInput(e)} className='w-100 mt-3' id="outlined-basic" label="Year" variant="outlined" />
      {invalidyear &&
        <p className='text-danger fw-bold'>Invalid Year</p>}

      <Stack direction="row" spacing={2}>
      <Button onClick={handleCalculate} className='w-50 mt-3' style={{backgroundColor: "black"}} variant="contained">Calculate</Button>
      <Button onClick={handleReset} className='w-50 mt-3' variant="outlined">Reset</Button>
      </Stack>

    </form>
    </div>
    </div>
    </>
  )
}

export default App
