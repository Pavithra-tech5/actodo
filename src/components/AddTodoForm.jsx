import { useState } from "react"

function AddTodoForm(props) {

    const activityarr = props.activityarr
    const setactivityarr = props.setactivityarr
    const [newactivity, setnewactivity] = useState("")

    function handleadd(evt) {
        setnewactivity(evt.target.value)
    }
    function addActivity() {
    setactivityarr([...activityarr,{id:activityarr.length+1, activity:newactivity}])
    setnewactivity([])
    }
    return (
        <div className="flex flex-col ">
            <h1 className="text-2xl font-medium">Manage Activities</h1>

            <div>
                <input value={newactivity} onChange={handleadd} type="text" className="border border-black bg-transparent" placeholder="Next Activity" />
                <button onClick={addActivity } className="bg-black text-white p-1 border boder-black"  >Add</button>
            </div>
        </div>
    )
}
export default AddTodoForm