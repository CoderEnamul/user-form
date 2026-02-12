"use client"
import { useFormStatus } from "react-dom";

export default function Button() {

  const {pending} = useFormStatus();

  return (
    <div>
      <button 
      className="bg-blue-600 w-full border-none rounded text-white p-2 my-3 disabled:opacity-25" 
      type="submit"
      disabled={pending}
      >
      Submit
     </button>
    </div>
  )
}
