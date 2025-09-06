import DashboardPage from "@/components/dashboard/DashboardPage";
import EmployeeDashboard from "@/components/employee/dashboard/EmployeeDashboard";
import TwoCircularBars from "@/components/shared/loading/TwoCircularBars";
import { getServerSession } from "next-auth";
import { useSession } from "next-auth/react";


export default function Dashboard({role}) {

    // if it's an employee
    if(role == "vi") return <EmployeeDashboard />

     // if it's an admin
    return (
        <DashboardPage />
    );
}


export async function getServerSideProps(context) {
    // checkinh if a valid session exist
    // in the request content (validating the cookie data)
    // pre-build in by next-auth
    const session = await getServerSession(context.req, context.res, {});

    return {
        props: {
            role: session.user.name.split('|')[2]
        }
    }

}