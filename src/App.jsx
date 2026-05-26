import AvatarList from './components/AvatarList';

function App() {
    const testUsers = [
        { id: 1, name: "Jan Kowalski", role: "Admin" },
        { id: 2, name: "Anna Nowak", role: "Developer" }
    ];

    return <AvatarList users={testUsers} />;
}

export default App;