import AddTodoForm from "./AddTodoForm"
import { useState } from "react"
import TodoList from "./TodoList"
function TodoContainer() {

const [activityarr, setactivityarr] = useState([{
        id: 1,
        activity: "Go for a Walk",
    },
    {
        id: 2,
        activity: "Have a Breakfast"
    },
    {
        id: 3,
        activity: "Take a Shower"
    }])


    return (
        <div>

            <div className="flex gap-5 flex-wrap">
                <AddTodoForm activityarr={activityarr} setactivityarr={setactivityarr}  />
                <TodoList activityarr={activityarr} setactivityarr={setactivityarr} />
            </div>

        </div>
    )
}
export default TodoContainer