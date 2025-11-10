export const TodoItem = ({item})=>{

return(
        <tr>
            <td>{item.number}</td>
            <td>{item.date}</td>
            <td>{item.counterparty}</td>
            <td>{item.surveyor}</td>
            <td>{item.comment}</td>
            <td>{item.manager}</td>
            <td>{item.phone}</td>
            <td>{item.address}</td>
            <td>{item.measurementDate}</td>
        </tr>


)
}
