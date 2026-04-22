import { useState, useEffect } from 'react'
import { useNavigate } from "react-router-dom"

function Todoapp() {

    const [Task, setTask] = useState("");
    const [Description, setDescription] = useState("");
    const [List, setList] = useState([]);
    const [Message, setMessage] = useState("");
    const [Error, setError] = useState("");

    const navigate = useNavigate()

    const apiurl = "http://localhost:8000"

    const handleSubmit = () => {
        setError("")
        if (Task.trim() === '' || Description.trim() === '') {
            setError("Fill all the fields")
            setTimeout(() => setError(""), 3000)
            return
        }
        else {
            fetch(apiurl + "/todos", {
                method: "POST",
                headers: {
                    'Content-type': 'application/json'
                },
                body: JSON.stringify({
                    title: Task,
                    description: Description
                })
            })
                .then((res) => {
                    console.log("Response:", res);
                    if (res.ok) {
                        setList(List => [...List, { title: Task, description: Description }])
                        setTask("")
                        setDescription("")
                        setMessage("Task Added Successfully")
                        // setTimeout(() => setMessage(""), 3000)
                    }
                    else {
                        console.log(Error);
                        setError("Unable to create the List")
                    }
                }).catch(() => {
                    setError("Unable to create the list")
                    setTimeout(() => setError(""), 3000)
                })
        }
    }


    const handle = () => {
        navigate("/next", {
        })
    }

    useEffect(() => {
        if (Message) {
            const timer = setTimeout(() => {
                setMessage("")
            }, 2000)
            return () => clearTimeout(timer)
        }
    }, [Message]);

    useEffect(() => {
        const timer = setTimeout(() => {
            setError("")
        }, 2000)
        return () => clearTimeout(timer)
    }, [Error])


    return (
        <div className="min-h-screen w-screen flex items-center justify-center bg-blue-200">
            <div className="border-2 rounded-sm m-2 inline-block min-h-80 w-95 bg-white">
                <h1 className="text-blue-900 text-center mt-4 text-3xl font-serif">TODO APP</h1>
                <div className="m-2 leading-loose p-2 ">
                    {Message && <p className="text-green-600">{Message}</p>}
                    <h3>Enter the task now</h3>
                    <div className=" ">
                        <input type="text" value={Task} onChange={(e) => setTask(e.target.value)} className="border-1 w-full px-2" placeholder="Task"></input>
                    </div>
                    <h3>Enter the description</h3>
                    <div className="">
                        <textarea type="text" value={Description} onChange={(e) => setDescription(e.target.value)} className=" border-1 w-full px-2" placeholder="Description"></textarea>
                    </div>
                    <div className=" flex my-2">
                        <button className="border-2 w-40 bg-blue-800 text-white  mx-auto rounded-lg p-1" onClick={handle}>View Tasks</button>
                        <button className="border-2 w-40 bg-blue-800 text-white mx-auto rounded-lg  p-1" onClick={() => {
                            console.log("Clicked"); handleSubmit();
                        }}> Submit</button>
                    </div>
                    {Error && <p>{Error}</p>}

                </div>
            </div>

        </div >
    )
}

export default Todoapp;