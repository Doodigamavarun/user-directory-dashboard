import { useNavigate } from "react-router-dom";

function UserTable({ users }) {
  const navigate = useNavigate();

  return (
    <table border="1">
      <thead>
        <tr>
          <th>Name</th>
          <th>Username</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Website</th>
          <th>Company</th>
          <th>City</th>
          <th>Street</th>
          <th>Zipcode</th>
        </tr>
      </thead>

      <tbody>
        {users.map(user => (
          <tr key={user.id} onClick={() => navigate(`/user/${user.id}`)}>
            <td>{user.name}</td>
            <td>{user.username}</td>
            <td>{user.email}</td>
            <td>{user.phone}</td>
            <td>{user.website}</td>
            <td>{user.company.name}</td>
            <td>{user.address.city}</td>
            <td>{user.address.street}</td>
            <td>{user.address.zipcode}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default UserTable;