import addUser from "../actions/addUser";
import Button from "./ui/Button";

export default function NewUserForm() {
  return (
    <div className="flex flex-col gap-4">
      <form 
      action={addUser}
      >
     <input 
     className="w-full rounded px-3 py-2 border border-gray-700 mb-2"
     type="text" 
     placeholder="Enter your name"
     required
     name="name"
     />
     <input 
     className="w-full rounded px-3 py-2 border border-gray-700"
     type="email" 
     placeholder="Enter your email address"
     required
     name="email"
     />
     <Button/>
    </form>
    </div>
  )
}
