import { useRef } from "react";
import { courseMap } from "@/utils/data/courses/navigator";
import { getCurrentLanguage } from "@/helpers/LanguageSwitcher";
import { LANGUAGE_TO_KEY } from "@/utils/statics";

export function FetchSpecificLessonHook() {
    
    // data containing lessons files locations 
    const navigatorMap = useRef(courseMap);

    function findLessonPath(courseId, lessonId) {
        // finding the corresponding course
        const cc = navigatorMap.current.find(e => e.courseId == courseId);
        // if course is found
        if(cc) {

            // getting the user selected language
            let language = getCurrentLanguage();
            // contructing the path of the file and
            // lazy loading the specific lesson data
            let data;
            data = require("@/utils/data/courses/"+cc.courseChapterFolderName+"/"+cc.courseFolderName+"/lesson"+lessonId+"-"+LANGUAGE_TO_KEY[language]+".json");
            // returning data
            return data;
        } else {
            alert(`Course ID ${courseId} not found !`);
        }
    }

    return {
        findLessonPath
    }

}