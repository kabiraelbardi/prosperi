import dynamic from "next/dynamic";

const ListCoursesPage = dynamic(() => import("@/components/course/ListCoursesPage"), {
    ssr: false,
});

function Courses() {
    return (
        <ListCoursesPage />
    );
}

export default Courses;