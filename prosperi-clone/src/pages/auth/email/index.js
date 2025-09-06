import EmailCollect from "@/components/auth/EmailCollect";
import HeaderFull from "@/components/layouts/HeaderFull";

function Email() {
    return (
        <div style={{ backgroundColor: "#fff"}}>
            <HeaderFull />
            <EmailCollect/>
        </div>
    );
}

export default Email;