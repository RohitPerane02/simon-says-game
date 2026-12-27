import React, { useState } from 'react'
let arr2=[];
let arr=[];
const App = () => {

    let [message,setmessage]=useState("REMEMBER THE BLINK AND SEQUENCE...");
    let [blink1, newblink1] = useState(false);
    let [blink2, newblink2] = useState(false);
    let [blink3, newblink3] = useState(false);
    let [blink4, newblink4] = useState(false);
    let [activeornot,enable] =useState(false);
    let [cs,csnew]=useState(0);
    let [hs,hsnew]=useState(0);
    const [isDisabled, setIsDisabled] = useState(false);
    function check() {
        let k = 0;

        for (let i = 0; i < arr2.length; i++) {
            if (arr[i] == arr2[i]) {
                console.log("good");
                k++;
            }
            else {
                setmessage("GAME OVER...");
                setIsDisabled(false);
                csnew(0);
                return;
            }
        }

        if (k == arr.length && arr2.length == arr.length) {
            csnew(cs+1);
            if(cs>hs)
            {
                hsnew(cs+1);
            }
            arr2 = [];
            startthegame();
        }
    }
    function startthegame()
    {
        let randomnumber=Math.floor(Math.random()*4+1);
        console.log(randomnumber);
        setmessage("Observe The Blink...");
        blink(randomnumber);
        setIsDisabled(true);
        enable(true);
    }

    function arraychamp(number)
    {
        arr.push(number);
    }

    function blink(number)
    {
        if (number == 1) {
            newblink1(true);
            setTimeout(() => {
                newblink1(false);
                setmessage("Click the Blinked Buttons in Sequence...");
            }, 2000);
            arraychamp(number);
        }
        else if (number == 2) {
            newblink2(true);
            setTimeout(() => {
                newblink2(false);
                setmessage("Click the Blinked Buttons in Sequence...");
            }, 2000);
            arraychamp(number);
        }
        else if (number == 3) {
            newblink3(true);
            setTimeout(() => {
                newblink3(false);
                setmessage("Click the Blinked Buttons in Sequence...");
            }, 2000);
            arraychamp(number);
        }
        else if (number == 4) {
            newblink4(true);
            setTimeout(() => {
                newblink4(false);
                setmessage("Click the Blinked Buttons in Sequence...");
            }, 2000);
            arraychamp(number);
        }
    }
  return (
    <div className='parent'>
        <div className='content'>
            <div className='heading1'>SIMON SAYS</div>
            <div className='heading2'>{message}</div>
            <div className='buttondiv'>
                <button className='start' disabled={isDisabled} onClick={()=>{
                    startthegame();
                }}>Start Game</button>
            </div>
        </div>
        <div className='circle'>
            <div className='box'>
                <button onClick={()=>{
                        arr2.push(1);
                        check();
                    }
                } disabled={!activeornot} style={{opacity: blink1 ? 0.3 : 1}} className='red'></button>
               <button onClick={()=>{
                 arr2.push(2);
                 check();
                }
                } disabled={!activeornot} style={{opacity: blink2 ? 0.3 : 1}} className='green'></button>
                <button onClick={()=>{
                    arr2.push(3);
                    check();
                }
                } disabled={!activeornot} style={{opacity: blink3 ? 0.3 : 1}} className='blue'></button>
                <button onClick={()=>{
                    arr2.push(4);
                    check();
                }
                } disabled={!activeornot} style={{opacity: blink4 ? 0.3 : 1}} className='yellow'></button>
            </div>
        </div>
        <div className='buttonbox'>
            <div className='quit'>
                <button className='quitbutton' onClick={()=>
                    {
                        arr=[];
                        arr2=[];
                        setIsDisabled(false);
                    }
                } >Quit</button>
            </div>
            <div className='scores'>
                <div className='cscore'>Current Score: {cs}</div>
                <div className='hscore'>High Score: {hs}</div>
            </div>
        </div>
    </div>
  );
}


export default App 