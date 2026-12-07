
import { createContext } from "react";
import { useState } from "react";
import toast from "react-hot-toast";


const AuthContext = createContext()

export const AuthProvider = ({children}) =>{
    const [currentUser,setCurrentUser] = useState(JSON.parse(localStorage.getItem('currentUser'))  || null)
    const [users,setUsers] = useState(JSON.parse(localStorage.getItem('users')) || [])

    const registerUser =(data) =>{
        const {username,email,password} = data
        const userwithusername = users.find((x) =>{
            return x.username === username
        })
        if(userwithusername){
            return toast.error("Username is already used")
        }

        const userwithemail = users.find((x) =>{
            return x.email === email
        })
        if(userwithemail){
            return toast.error("This email is already registered")
        }

        setUsers((prev) =>([...prev,data]))
       
        toast.success("Registraion is Successfull")
        return true

    }

    const loginUser = (data) =>{
        const {email,password} = data
        const user = users.find((x) =>{
            return x.email === email
        })
        if(!user){
            return toast.error("User is not registered")
        }
        const verified = user.password == password
        if(!verified){
            return toast.error("Invalid Password")
        }
        setCurrentUser(user)
        
        toast.success("Login Successfull")
        return true

    }

    const logout = () =>{
        setCurrentUser(null)
        localStorage.removeItem('currentUser')
        return true
    }



    return <AuthContext.Provider value={{ currentUser,users,registerUser,loginUser,logout}}>
        {children}
    </AuthContext.Provider>
}
export default AuthContext




