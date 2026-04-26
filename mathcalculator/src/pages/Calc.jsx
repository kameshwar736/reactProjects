import React, { useState } from 'react'

const Calc = () => {

    let [calValue, setcalValue] = useState("")
    let [first, setFirst] = useState("")
    let changeData = Number(first)
    let [operator, setOperator] = useState("")

    let result = ""
    const one = () => {
        setcalValue(calValue += "1")

    }

    const two = () => {

        setcalValue(calValue += "2")


    }

    const three = () => {
        setcalValue(calValue += "3")
    }

    const four = () => {
        setcalValue(calValue += "4")
    }

    const five = () => {
        setcalValue(calValue += "5")
    }

    const six = () => {
        setcalValue(calValue += "6")
    }

    const seven = () => {
        setcalValue(calValue += "7")
    }

    const eight = () => {
        setcalValue(calValue += "8")
    }

    const nine = () => {
        setcalValue(calValue += "9")
    }

    const zero = () => {
        setcalValue(calValue += "0")
    }

    const add = () => {
        setFirst(calValue)
        setcalValue("")
        setOperator("+")

    }

    const sub = () => {

        setFirst(calValue)
        setcalValue("")
        setOperator("-")
    }

    const mul = () => {

        setFirst(calValue)
        setcalValue("")
        setOperator("x")

    }

    const divi = () => {

        setFirst(calValue)
        setcalValue("")
        setOperator("/")

    }

    const process = () => {


        if (operator == "+") {
            console.log(changeData + Number(calValue));

            result = changeData + Number(calValue)

            setcalValue(result)

        }

        if (operator == "-") {
            console.log(changeData - Number(calValue));

            result = changeData - Number(calValue)

            setcalValue(result)

        }

        if (operator == "/") {
            console.log(changeData / Number(calValue));

            result = changeData / Number(calValue)

            setcalValue(result)

        }

        if (operator == "x") {
            console.log(changeData * Number(calValue));

            result = changeData * Number(calValue)

            setcalValue(result)

        }



    }

    const clear = () =>{

        setcalValue("")
        setOperator("")
        setFirst("")
        changeData = 0


    }




    return (
        <>


      


              <div className='flex flex-col justify-center items-center mt-30  '>
                <div className='bg-black text-amber-300 flex flex-col p-10 h-130 w-120 rounded-2xl pt-20'>
                    <div className=' bg-gray-800 w-97 p-4 rounded'>
                        <input type="text" placeholder='Enter value use One Operator' value={calValue} className='w-90 h-10 p-3 text-2xl text-end' />
                    </div>
                    <div className='flex justify-evenly mt-3'>
                        <div>
                            <button onClick={one} className='bg-gray-800 p-3 w-20 m-1.5 rounded font-bold text-2xl'>1</button>
                            <button onClick={two} className='bg-gray-800 p-3 w-20 m-1.5 rounded font-bold text-2xl' >2</button>
                            <button onClick={three} className='bg-gray-800 p-3 w-20 m-1.5 rounded font-bold text-2xl' >3</button>
                            <button onClick={four} className='bg-gray-800 p-3 w-20 m-1.5 rounded font-bold text-2xl'>4</button>
                            <button onClick={five} className='bg-gray-800 p-3 w-20 m-1.5 rounded font-bold text-2xl'>5</button>
                            <button onClick={six} className='bg-gray-800 p-3 w-20 m-1.5 rounded font-bold text-2xl'>6</button>
                            <button onClick={seven} className='bg-gray-800 p-3 w-20 m-1.5 rounded font-bold text-2xl'>7</button>
                            <button onClick={eight} className='bg-gray-800 p-3 w-20 m-1.5 rounded font-bold text-2xl'>8</button>
                            <button onClick={nine} className='bg-gray-800 p-3 w-20 m-1.5 rounded font-bold text-2xl'>9</button>
                            <button onClick={zero} className='bg-gray-800 p-3 w-20 m-1.5 rounded font-bold text-2xl'>0</button>
                            <button onClick={clear} className='bg-gray-800 p-3 w-20 m-1.5 rounded font-bold text-2xl'>C</button>
                            <button onClick={process} className='bg-gray-800 p-3 w-20 m-1.5 rounded font-bold text-2xl'>=</button>
                        </div>
                        <div>
                            <button onClick={add} className='bg-gray-800 p-3 w-20 m-1.5 rounded font-bold text-2xl' >+</button>
                            <button onClick={sub} className='bg-gray-800 p-3 w-20 m-1.5 rounded font-bold text-2xl'>-</button>
                            <button onClick={mul} className='bg-gray-800 p-3 w-20 m-1.5 rounded font-bold text-2xl'>X</button>
                            <button onClick={divi} className='bg-gray-800 p-3 w-20 m-1.5 rounded font-bold text-2xl'>/</button>

                        </div>

                    </div>

                </div>
            </div>



          
        </>
    )
}

export default Calc