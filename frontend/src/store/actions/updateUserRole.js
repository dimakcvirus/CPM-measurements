import { ACTION_TYPE } from "./action-type";

export const updateUserRole = (id, newRole) => ({
    type: ACTION_TYPE.UPDATE_USER_ROLE,
    payload: { id, newRole },
});
