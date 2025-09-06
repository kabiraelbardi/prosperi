import { useTranslation } from "@/context/Translation";
import Header from "./Header";
import ProfileHeader from "./ProfileHeader";
import SettingHeader from "./SettingHeader";
import { useRouter } from "next/router";

function HeaderController() {

    // accessing translation data
    const { t } = useTranslation();

    var pathname = useRouter().pathname;
    // getting the current path name
    const currentPathName = pathname;

    
    // rendering the right header for the current route
    if(currentPathName == "/courses") return <Header />
    else if(currentPathName == "/digests") return <Header />
    else if(currentPathName == "/simulator") return <Header />
    else if(currentPathName == "/chat") return <Header hideCash hideStreak />
    else if(currentPathName == "/profile") return <ProfileHeader/>
    else if(currentPathName == "/profile/settings") return <SettingHeader title={t['settings']} goBackTolink={"/profile"} />
    else if(currentPathName == "/profile/settings/language") return <SettingHeader title={t['language']} goBackTolink={"/profile/settings"} />
    else if(currentPathName.includes("terms-conditions")) return <SettingHeader title={t['tac']} goBackTolink={"/profile/settings"} crossIcon/>
    else if(currentPathName.includes("privacy-policy")) return <SettingHeader title={t['pp']} goBackTolink={"/profile/settings"} crossIcon/>
    else if(currentPathName.includes("subscription-terms")) return <SettingHeader title={t['subscription_terms']} goBackTolink={"/profile/settings"} crossIcon/>
    else if(currentPathName == "/profile/settings/subscription") return <SettingHeader title={t['subscription']} goBackTolink={"/profile/settings"} />
    else if(currentPathName == "/simulator/sell-assets") return <Header hideLogo hideStreak />
    else if(currentPathName == "/simulator/buy-assets") return <Header hideLogo hideStreak />
    else return <></>
}

export default HeaderController;