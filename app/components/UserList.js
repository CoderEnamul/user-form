import { readUsers } from "../lib/users";

export default async function UserList() {
  const getUsers = async () => {

    const users = await readUsers();
    return users;
  };
  
  const users = await getUsers();

  return (
    <div className='box-secondary mt-20'>
        <h2 className='font-bold text-2xl mb-6'>USER LIST</h2>

        <div>
          {users.length > 0 ? users.map((user, index) => (
            <p key={user.id}>{user.name}- {user.email }</p>
          )) :
          <div>No users found</div>}
            
        </div>
      
    </div>
  )
}
