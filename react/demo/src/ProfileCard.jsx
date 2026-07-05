export default function ProfileCard({id, name, degree}) {
  return (
    <>
      <tr>
        <td>{id}</td>
        <td>{name}</td>
        <td>{degree}</td>
      </tr>
    </>
  )
}