import SellingPageV2 from "@/components/selling-page/SellingPageV2";
import { useEffect, useState } from "react";

function SellingPageIndex() {

    const [gender, setGender] = useState(null);

    useEffect(() => {
        setGender(localStorage.getItem('visitor-gender'));
    }, [])

    return (
        <div style={{ backgroundColor: "#fff" }}>
            <SellingPageV2 gender={gender} />
        </div>
    );
}

export default SellingPageIndex;