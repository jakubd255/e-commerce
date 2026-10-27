import { countUsersByRole, createUser } from "./queries/users";

export const initAdmin = async () => {
    const count = await countUsersByRole("ADMIN");
    if(!count) {
        await createUser({
            name: "Admin",
            email: process.env.ADMIN_EMAIL!,
            rawPassword: process.env.ADMIN_PASSWORD!, 
            role: "ADMIN", 
            verified: true
        });
        console.log("Admin has been created");
    }
}