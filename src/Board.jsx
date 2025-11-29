import React, { useRef, useEffect } from "react";
import { useState } from "react";
import { FaCanadianMapleLeaf } from "react-icons/fa6";
const Board = () => {
  let Card = [];
  let [card, setcard] = useState([]);
  let check = [];
  let refelement = useRef([]);
  let refelement1 = useRef([]);
  let [score, setscore] = useState(0);
  let [count, setcount] = useState(0);
  let [tog, settog] = useState(false);
  let [moves, setmoves] = useState(5);
  let [select, setselect] = useState([]);
  let correct = new Audio("/game-bonus-144751.mp3");
  let wrong = new Audio("/failed-295059.mp3");
  let num = [
    "one-removebg-preview.png",
    "two-removebg-preview.png",
    "three-removebg-preview.png",
    "four-removebg-preview.png",
    "five-removebg-preview.png",
  ];
  useEffect(() => {
    Card=[]
    for (let i = 0; i <= 30; i++) {
      num.forEach((val, ind) => {
        if (Card.length <= 30) {
          Card.push(val);
          Card.push(val);
        }
      });
    }
    Card = Card.slice(0, 30);

    for (let j = 0; j <= Card.length - 1; j++) {
      let random1 = Math.floor(Math.random() * Card.length - 1);

      if (random1 < 0) {
        [Card[random1 * -1], Card[j]] = [Card[j], Card[random1 * -1]];
      } else {
        [Card[random1], Card[j]] = [Card[j], Card[random1]];
      }
    }
   
    setcard(Card);

    return () => {};
  }, [count]);

 

  

  function Target1(ind) {
   

    let u = select.includes(ind);
   

    if (!select.includes(ind)) {
     

      let a = refelement[ind];

      
      let c = refelement1[ind];
      c.classList.toggle("rotate-y-180");

      if (check.length < 1) {
        check.push({ src: JSON.stringify(a.src), index: ind });
      } else {
        console.log(check);
        if (check[0].src == JSON.stringify(a.src)&&check[0].index!==ind) {
          correct.play();
        

          let selectb = [...select];
          selectb.push(check[0].index);
          selectb.push(ind);
          
          setselect(selectb);

          setmoves(moves - 1);
          setscore(score + 10);
          check = [];
        } else {
        
          wrong.play();
          setTimeout(() => {
            let s = refelement1[check[0].index];

            setmoves(moves - 1);
            s.classList.toggle("rotate-y-180");
            c.classList.toggle("rotate-y-180");
            check = [];
          
          }, 1500);
        }
      }
    }
  }

  useEffect(() => {
    if (score == 150) {
   
      setTimeout(() => {
        settog(true);
        setcard([]);
      }, 1000);
    }
    return () => {};
  }, [score]);



  useEffect(() => {
    if (moves==0) {
      settog(true)
    }
  
    return () => {
      
    }
  }, [moves])
  

  return (
    <>
      <div className="one h-[110vh] w-[100%]  flex justify-center flex-col items-center">
        <div className="om h-[80px] py-[10px] border-t-[25px]  border-b-[0px]  border-x-[25px] border justify-around flex text-white bg-black w-[600px]">
          <p className="text-[25px] my-[0px] font-bold ">Score:{score}</p>
          <p className="text-[25px] my-[0px] font-bold ">Moves:{moves}</p>
        
        </div>
        <div className="h-[740px] relative w-[600px]  bg-black border-[15px] border  flex flex-wrap gap-[10px] justify-center items-center">
          <div
            className={`mo h-[740px]  ${
              tog == true ? "flex" : "hidden"
            } flex-col gap-y-[30px] text-white absolute z-[10] top-0 bg-red-500 w-[600px]  border-[15px] border   flex-wrap gap-[10px] justify-center items-center`}
          >
             <p className="text-[25px] my-[0px] font-bold ">{moves==0?"Game Over":"You Win"}</p>
            <p className="text-[25px] my-[0px] font-bold ">Score:{score}</p>
            <p className="text-[25px] my-[0px] font-bold ">Moves:{moves}</p>
            <button
              onClick={() => {
                window.location.reload(),setmoves(5), setscore(0), setselect([]);
              }}
              className="bg-blue-800 rounded-[5px] font-semibold text-white py-[5px] px-[20px]"
            >
              Play Again
            </button>
          </div>
          {card.map((val, id) => {
            return (
              <div
                key={id}
                onClick={(e) => {
                  Target1(id);

                  //   Target1(e, id,val), gat(id), condition(val, id),tg();
                }}
                className="flex    justify-center items-center "
              >
                <div className="h-[100px]  flex items-center   w-[100px] bg-white mt-[5px] rounded-[4px]  text-[20px] text-white  cursor-pointer group perspective">
                  <div
                    id={`mp${id}`}
                    className={`relative preserve-3d    w-full h-full duration-1000 `}
                  >
                    <div className="absolute backface-hidden w-full h-full  justify-center bg1  border-2 border-black  flex items-center  ">
                      <FaCanadianMapleLeaf className="text-[55px] text-green-800" />
                    </div>
                    <div
                      ref={(el) => {
                        refelement1[id] = el;
                      }}
                      className="absolute  rotate-y-180   backface-hidden w-[100px] h-[100px] text-white  bg1 overflow-hidden flex items-center  justify-center"
                    >
                      <img
                        ref={(el) => {
                          refelement[id] = el;
                        }}
                        src={val}
                        className="h-[100px]  ml-[15px]  w-[100px]  "
                      ></img>
                      <div className="text-center flex flex-col items-center justify-center h-full text-gray-800 px-2 pb-24"></div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Board;
