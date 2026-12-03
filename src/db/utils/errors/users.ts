import { CONSTRAINTS } from "./constraints";
import { dbErrorMapper, FieldErrors } from ".";

export const userDbErrors = dbErrorMapper<FieldErrors>([
    {
        kind: "unique", 
        constraint: CONSTRAINTS.usersEmail, 
        error: {email: ["This email is already taken"]}
    }
]);