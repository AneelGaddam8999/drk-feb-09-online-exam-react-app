import React, { useState } from 'react'

import '../assets/css/question.css'


export default function QuestionsPage() {

    const question =
        [
            {
                "qtitle": "1. Who developed Python Programming Language?",
                "optA": "a)  Wick van Rossum",
                "optB": "b) Rasmus Lerdorf",
                "optC": "c) Guido van Rossum",
                "optD": "d) Niene Stom"

            },
            {
                "qtitle": "2. Which type of Programming does Python support?",
                "optA": "a)  object-oriented programming",
                "optB": "b) structured programming",
                "optC": "c) functional programming",
                "optD": "d) all of the mentioned"

            },
            {
                "qtitle": "3.Which of the following is the correct extension of the Python file?",
                "optA": "a) .py",
                "optB": "b) .p",
                "optC": "c) .pl",
                "optD": "d) .python"

            },
            {
                "qtitle": "4. Is Python code compiled or interpreted?",
                "optA": "a) Python is an interpreted language",
                "optB": "b) Python is a compiled language",
                "optC": "c) Python is both compiled and interpreted",
                "optD": "d) None of the above"

            },
            {
                "qtitle": "5. All keywords in Python are in _________",
                "optA": "a)  Capitalized",
                "optB": "b) lower case",
                "optC": "c) UPPER CASE",
                "optD": "d) None of the mentioned"
            },
            {
                "qtitle": "6. What will be the value of the following Python expression?\n4 + 3 % 5",
                "optA": "a) 7",
                "optB": "b) 2",
                "optC": "c) 4",
                "optD": "d) 1"
            },
            {
                "qtitle": "7. Which of the following is used to define a block of code in Python language?",
                "optA": "a)  Indentation",
                "optB": "b)  Key",
                "optC": "c)  Brackets",
                "optD": "d)  All of the mentioned"
            },
            {
                "qtitle": "8. Which of the following functions can help us to find the version of python that we are currently working on?",
                "optA": "a)  sys.version",
                "optB": "b)  platform.version",
                "optC": "c)  python.version",
                "optD": "d)  None of the mentioned"
            },
            {
                "qtitle": "9. Which of the following is the correct way to declare a variable and initialize it with the value 5 in Python?",
                "optA": "a)  x = 5",
                "optB": "b)  x = int(5)",
                "optC": "c) Both the above",
                "optD": "d) None of the above"
            },
            {   "qtitle": "10. Which of the following is the correct way to create a function in Python?",                  
                "optA": "a)  function myfunction():",
                "optB": "b)  def myfunction():",
                "optC": "c)  create myfunction():",
                "optD": "d)  None of the above"
            },
            {
                "qtitle": "11. Which of the following is used to define a block of code in Python language?",
                "optA": "a)  Indentation",
                "optB": "b)  Key",
                "optC": "c)  Brackets",
                "optD": "d)  All of the mentioned"
            },
            {
                "qtitle": "12. Which of the following functions can help us to find the version of python that we are currently working on?",
                "optA": "a)  sys.version",
                "optB": "b)  platform.version",
                "optC": "c)  python.version",
                "optD": "d)  None of the mentioned"
            },
            {
                "qtitle": "13. Which of the following is the correct way to declare a variable and initialize it with the value 5 in Python?",
                "optA": "a)  x = 5",
                "optB": "b)  x = int(5)",
                "optC": "c) Both the above",
                "optD": "d) None of the above"
            },
            {
                "qtitle": "14. Which of the following is the correct way to create a function in Python?",
                "optA": "a)  function myfunction():",
                "optB": "b)  def myfunction():",
                "optC": "c)  create myfunction():",
                "optD": "d)  None of the above"
            },
            {
                "qtitle": "15. Which of the following is used to define a block of code in Python language?",
                "optA": "a)  Indentation",
                "optB": "b)  Key",
                "optC": "c)  Brackets",
                "optD": "d)  All of the mentioned"
            }

        ]

    const gotoNext = ()=>{
    i++;
    i=i>15?15:i;
    setIndex(i);
    console.log("i--->"+i);
    
}

const gotoPrev = ()=>{
    i--;
    i=i<0?0:i;
    setIndex(i);
    console.log("i--->"+i);
    
}

const showButton = (questionNum: number) => {
    setIndex(questionNum - 1);
}

const qno = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];

 const [index, setIndex] = useState(0);

let i=index;
return (
        <div>

            <div className='qp'>

                <div>
                    {qno.map(
                        (i) => (
                            i % 5 == 0 ? <>
                                <button
                                    onClick={() => { showButton(i) }}
                                    type="button"
                                    className="btn btn-warning qpbutton">{i}</button>

                                <br></br><br></br></> :
                                <button
                                    onClick={() => { showButton(i) }}
                                    type="button"
                                    className="btn btn-warning qpbutton">{i}</button>
                        )
                    )}
                </div>


            </div>

            <div className='questiomMargin'>


                {question[index].qtitle}
                <br></br>
                <br></br>

                <input type="checkbox" />&nbsp;&nbsp;&nbsp;
                {question[index].optA}
                <br></br>
                <br></br>

                <input type="checkbox" />&nbsp;&nbsp;&nbsp;
                {question[index].optB}
                <br></br>
                <br></br>
                <input type="checkbox" />&nbsp;&nbsp;&nbsp;
                {question[index].optC}
                <br></br>
                <br></br>
                <input type="checkbox" />&nbsp;&nbsp;&nbsp;
                {question[index].optD}
                <br></br>
                <br></br>
                <div className='npbutton'>

                    <button
                        onClick={gotoPrev}
                        type="button"
                        className="btn btn-primary npbutton">Prev</button>

                    <button
                        onClick={gotoNext}
                        type="button" className="btn btn-primary">Next</button>

                </div>

            </div>

        </div>

    )
}