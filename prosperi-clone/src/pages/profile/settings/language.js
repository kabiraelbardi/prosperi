import dynamic from "next/dynamic";

const LanguageSelectPage = dynamic(() => import('@/components/profile/LanguageSelectPage'), {
    ssr: false,
});

function LanguagePage() {
    return (
        <LanguageSelectPage/>
    );
}

export default LanguagePage;