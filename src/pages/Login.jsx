import { useState } from "react"
import { Link } from "react-router-dom"
import { useNavigate } from "react-router-dom"

function Login(props) {

    const navigate = useNavigate()
    const [eusername, seteusername] = useState()
    const [epassword, setepassword] = useState()
    const [ruser, setruser] = useState(true)

const users = props.users


    function checkusers() {

        var userfound = false
        users.forEach(function (item) {
            if (item.username === eusername && item.password === epassword) {
                console.log("Login Successful")
                userfound=true
                navigate("/landing", {state:{user: eusername}})
            }
        })

        if(userfound===false)
        {
            console.log("Login Failed")
            setruser (false)
            
        }
    }

    function handleUInput(evt) {
        seteusername(evt.target.value)
    }

    function handlePInput(evt) {
        setepassword(evt.target.value)
    }


    return (<div className="bg-black p-10">
        <div className="bg-[#EFEFEF] p-10 border rounded-md">
            <h1 className="text-3xl font-medium">Hey Hi</h1>
            {ruser ? <p>I help you manage your activities after you login:)</p>
                : <p className="text-red-500">Please SignUp before you Login</p>}

            <div className="flex flex-col gap-2 my-2">
                <input type="text" className="w-52 border-black p-1 bg-transparent border rounded-md" placeholder="Username" onChange={handleUInput}></input>

                <input type="text" className="w-52 border-black p-1 bg-transparent border rounded-md" placeholder="Password" onChange={handlePInput}></input>

                <button className="bg-[#8272DA] w-24 p-1 rounded-md" onClick={checkusers}>Login</button>
                <p>Dont have an account? <Link to={"/signup"} className="underline ">SignUp</Link></p>
            </div>
        </div>
    </div>)
}
export default Login