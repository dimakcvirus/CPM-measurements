import moment from "moment";
import {useNavigate} from "react-router";


export const TodoItem = ({ item }) => {
    const navigate  = useNavigate()
    const onClick = (item)=>{
        console.log()
        navigate(`/todo/${item._id}`)
    }
    return (
        <tr onClick={()=>onClick(item)}>
            <td>{moment(item.createdAt).format("DD.MM.YYYY")}</td>
            <td>{item.counterparty}</td>
            <td>{item.surveyor}</td>
            <td>{item.comment}</td>
            <td>{item.manager}</td>
            <td>{item.phone}</td>
            <td>{item.address}</td>
            <td>{item.measurementDate}</td>
        </tr>
    );
};
