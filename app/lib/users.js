
export const createUser = async (userData) => {
    const response = await fetch("http://localhost:8000/users", {
        method: "POST",
        headers: {"content-type" : "application/json"},
        body: JSON.stringify(userData),
    })

    const user = response.json();
    return user;
}

export const readUsers = async () => {
    const response = await fetch("http://localhost:8000/users");

    const users = await response.json();

    return users;
    
}


