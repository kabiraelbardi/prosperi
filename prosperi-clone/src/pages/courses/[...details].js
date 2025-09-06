import LaunchSpecificLesson from "@/components/course/courseLauncher/LaunchSpecificLesson";
import { Container } from "@chakra-ui/react";
import { useRouter } from "next/router";
import { useMemo, useState } from "react";
import { FetchSpecificLessonHook } from "@/hooks/FetchSpecificLessonHook";

function LessonLauncher() {
    
    // Slug is a Table of lenght 3
    // details[] => /${courseId}/lessons/${lessonId}
    const details = useRouter().query.details;

    const [data, setData] = useState([]);

    const { findLessonPath } = FetchSpecificLessonHook();

    useMemo(() => {
        if(details) {
            setData(findLessonPath(details[0], details[2]));
        }
    }, [details])


    if(details == undefined || !data) 
        return <h1>Loading ...</h1>

    return <LaunchSpecificLesson data={data} />
}

export default LessonLauncher;