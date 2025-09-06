import { signOut } from "next-auth/react";

export function LogoutHook() {

    async function logout() {
        await signOut({redirect: false});
        window.location.href = "/login";
    }


    return { logout };

}