import { getAllUsers } from "@/services/UserService";
import { useQuery } from "react-query";

export default function queryUsers() {
    return useQuery('users', getAllUsers);
}