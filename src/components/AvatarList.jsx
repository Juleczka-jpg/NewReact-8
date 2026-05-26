function AvatarList({ users }) {


    return (
        <>
            {users.map((user) => (
                <div key={user.id}
                    style={{ border: '2px solid white', width: 'fit-content', margin: '10px', padding: '10px'}} >

                    <img src={`https://i.pravatar.cc/60?u=${user.id}`}
                        alt={user.name} />

                    <h3>{user.name}</h3>

                    <p>{user.role}</p>

                </div>
            ))}
        </>
    )
}

export default AvatarList
