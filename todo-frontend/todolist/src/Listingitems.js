import { useEffect, useState } from "react"

function Listingitems() {

    const [List, setList] = useState([])
    const [Error, setError] = useState("")
    const [EditId, setEditId] = useState(-1)
    const [EditTask, setEditTask] = useState("")
    const [EditDescription, setEditDescription] = useState("")
    const [Message, setMessage] = useState("");

    const apiurl = "http://localhost:8000"

    useEffect(() => {
        fetch(apiurl + "/todos")
            .then((res) => { return res.json() })
            .then((res) => setList(res))
            .catch(() => setError("Failed to fetch data"))
    }, [])

    const handleEdit = (item) => {
        setEditId(item._id)
        setEditTask(item.title)
        setEditDescription(item.description)
    }

    const handleUpdate = () => {
        setError("")
        if (EditTask.trim() !== '' || EditDescription.trim() !== '') {
            fetch(apiurl + "/todos/" + EditId, {
                method: "PUT",
                headers: {
                    'Content-type': 'application/json'
                },
                body: JSON.stringify({
                    title: EditTask,
                    description: EditDescription
                })
            }).then((res) => {
                if (res.ok) {
                    const updatedlist = List.map((item) => {
                        if (item._id === EditId) {
                            item.title = EditTask
                            item.description = EditDescription
                        }
                        return item
                    })

                    setList(updatedlist)
                    setEditTask("")
                    setEditDescription("")
                    setEditId(-1)
                    setMessage("Item updated successfully")
                }
                else {
                    setError("Unable to update list")
                }
            })
                .catch(() => {
                    setError("Unable to update", Error)
                })
        }
    }

    const handleCancel = () => {
        setEditId(-1)
    }

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete the task? ")) {
            fetch(apiurl + "/todos/" + id, {
                method: "DELETE"
            }).then(() => {
                const deletetask = List.filter((item) =>
                    item._id !== id
                )
                setList(deletetask)
            })
        }
    }

    const handleCheckbox = (id) => {
        setList((List) =>
            List.map((item) =>
                item._id === id
                    ? { ...item, completed: !item.completed }
                    : item
            )
        )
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
            <div className="border-2 rounded-sm m-2 inline-block min-h-80 w-[800px] bg-white p-auto">
                <h1 className="text-blue-900 text-center my-4 text-3xl font-serif">Tasks</h1>
                {Error && <p>{Error}</p>}
                {Message && <p className="text-blue-600 p-2 m-2">{Message}</p>}
                <div className="">
                    <ul className="">
                        {
                            List?.map((item) =>

                                <li className="mx-3 mb-2 rounded-md bg-pink-200 grid grid-cols-2 items-center">
                                    <div className="flex flex-col">
                                        {
                                            EditId === -1 || EditId !== item._id ? <>
                                                <div className="flex items-center">
                                                    <input type="checkbox" className="w-4 min-h-5 m-2" checked={item.completed} onChange={() => handleCheckbox(item._id)} />
                                                    <p className={`mb-1 p-1 ${item.completed ? 'line-through text-black-500' : ''}`}>{item.title}</p>
                                                </div>
                                                <p className={`mb-1 p-1 ml-8 ${item.completed ? 'line-through text-black-200' : ''}`}>{item.description}</p>
                                            </> : <>
                                                <input placeholder="Task" onChange={(e) => setEditTask(e.target.value)} value={EditTask} type="text" className="border-1 w-full px-2 mx-6 my-1 bg-white" />
                                                <input placeholder="Description" onChange={(e) => setEditDescription(e.target.value)} value={EditDescription} className="border-1 w-full px-2 mx-6 bg-white" type="text" />
                                            </>
                                        }
                                    </div>
                                    <div className="flex items-center justify-end space-x-2 p-5 rounded-lg">
                                        {EditId === -1 ? (<button className=" bg-blue-500 w-20 p-2 rounded-sm " onClick={() => handleEdit(item)}>Edit</button>) : (<button className=" bg-blue-500 w-20 p-2 rounded-sm " onClick={handleUpdate} >Update</button>)}
                                        {EditId === -1 ? (<button className=" bg-blue-500 w-20 p-2 rounded-sm" onClick={() => handleDelete(item._id)}>Delete</button>) : (<button className=" bg-blue-500 w-20 p-2 rounded-sm" onClick={handleCancel}>Cancel</button>)}
                                    </div>
                                </li>
                            )
                        }
                    </ul>
                </div>
            </div >
        </div >
    )
}

export default Listingitems;