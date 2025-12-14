import { fetchUsers } from "../actions";
import { request } from "../../utils/request";
export const fetchUsersFromServer = () => {
    return async (dispatch) => {
        const response = await request("/users", "GET");

        console.log("sanki", response);
        dispatch(fetchUsers(response));
    };
};
