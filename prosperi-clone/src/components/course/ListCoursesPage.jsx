import { Container, Text, VStack, Image } from "@chakra-ui/react";
import styles from './ListCoursesPage.module.css';
import { useMemo, useState } from "react";
import { 
    courses_en, 
    endCourses_en, 
    courses_fr, 
    endCourses_fr,
    courses_ar, 
    endCourses_ar, 
    courses_es, 
    endCourses_es,
    courses_it, 
    endCourses_it, 
    courses_nl, 
    endCourses_nl,
    courses_de, 
    endCourses_de, 
    courses_no, 
    endCourses_no
} 
from "@/utils/data/coursesList";
import StartLeconPopOver from "./popovers/StartLeconPopOver";
import CompletedLeson from "./courseDesigns/CompletedLeson";
import FuturLeson from "./courseDesigns/FuturLeson";
import CurrentLeson from "./courseDesigns/CurrentLeson";
import { useUserProgress } from "@/context/UserProgress";
import { getCurrentLanguage } from "@/helpers/LanguageSwitcher";

function ListCoursesPage() {

    // loading page static content
    const data = useMemo(() => {
        switch(getCurrentLanguage()) {
            case "english": return courses_en;
            case "french": return courses_fr;
            case "arabic": return courses_ar;
            case "spanish": return courses_es;
            case "italian": return courses_it;
            case "dutch": return courses_nl;
            case "deutsch": return courses_de;
            case "norwegian": return courses_no;
        }
    }, []);

    const stayTuned = useMemo(() => {
        switch(getCurrentLanguage()) {
            case "english": return endCourses_en;
            case "french": return endCourses_fr;
            case "arabic": return endCourses_ar;
            case "spanish": return endCourses_es;
            case "italian": return endCourses_it;
            case "dutch": return endCourses_nl;
            case "deutsch": return endCourses_de;
            case "norwegian": return endCourses_no;
        }
    }, []);
    // togling the popover
    const [show, setShow] = useState(false);
    // controlling the popover content
    const [isFuturLeson, setIsFuturLeson] = useState(false);
    // controlling the stars to show on popovers load
    const [completedLessons, setCompletedLessons] = useState(2);
    // controlling the state of the course id that the user clicked on
    const [courseId, setCourseId] = useState(undefined);
    // tracking x & y positions on user mouse click
    const [xpos, setXpos] = useState("");
    const [ypos, setYpos] = useState("");
    // getting the user state
    const { courseLevel } = useUserProgress();

    /**
     * 
     * @param event: view details 
     * @param isFuturLeson: boolean indicating if it's a future lesson or not! (popover content)
     * @param completedLessons: number of stars to show on current course
     * @param courseId: sent anly from completed course (because we need to know the completed course id, to open it up
     *                  for revison, if user want to do so!)
     */
    function PopoverShowUp(event, isFuturLeson, completedLessons, courseId) {
        // if user want to start an already completed lesson for revison
        // if courseId is not undefined, that means that the event was trigered from
        // the CompletedLesson Component, so we take the id and fetch the course with
        // that id for the user (last lesson !)
        if(courseId) {
            setCourseId(courseId);
        }
        // set completed lessons number
        setCompletedLessons(completedLessons);
        // scroll to section to make it appear at
        // the center of the screen
        window.scroll({
            top: event.pageY-200, 
            left: 0,
            behavior: "smooth"
        });
        // if the leson is a futur leson
        if(isFuturLeson) {
            setIsFuturLeson(true);
            setShow(p => !p);
            setXpos(event.pageX-180+"px");
            setYpos(event.pageY+20+"px");
        } else {
            // in case if a click was a futur leson
            // we go back to the initial state
            setIsFuturLeson(false);
            setShow(p => !p);
            setXpos(event.pageX-180+"px");
            setYpos(event.pageY+20+"px");
        }
        
    }

    /**
     * Hide popover if clicked anywhere on the container
     */
    function hidePopupIfinShowState() {
        if(show) {
            setShow(false);
        }
    }

    return (
        <Container  
            position="relative"
            padding="0px" 
            background="linear-gradient(rgb(43, 43, 88) 0%, rgb(34, 17, 105) 100%)"
            onClick={hidePopupIfinShowState}
        >
            {/* Courses List */}
            {data.map((e, k) => (
                <div key={k}>
                    <Text 
                        fontSize="3xl" 
                        fontWeight="600" 
                        textAlign="center" 
                        color="white"
                        paddingTop="20px"
                    >
                        {e.title}
                    </Text>
                    <br />
                    <Container
                        className={styles.courseBox} 
                        backgroundImage={"url("+e.bgImageName+")"}
                    >
                        {/* Listing subcourses */}
                        {e.subCourses.map((subCourse, subKey) => {
                            // if it's a completed course
                            if(courseLevel.courseId > (subCourse.id)) return (
                                <CompletedLeson 
                                    key={subKey}
                                    // course id start from 1
                                    courseId={subKey+1}
                                    title={subCourse.title}
                                    position={subCourse.position}
                                    PopoverShowUp={PopoverShowUp}
                                />
                            )
                            // if it's current course
                            if(courseLevel.courseId == (subCourse.id)) return (
                                <CurrentLeson 
                                    key={subKey}
                                    image={subCourse.image}
                                    title={subCourse.title}
                                    position={subCourse.position}
                                    PopoverShowUp={PopoverShowUp}
                                />
                            )
                            // if it's a futur course
                            return (
                                <FuturLeson 
                                    key={subKey}
                                    image={subCourse.image}
                                    title={subCourse.title}
                                    position={subCourse.position}
                                    PopoverShowUp={PopoverShowUp}
                                />
                            )
                        })}
                    </Container>
                </div>
            ))}
            
            {/* End course */}
            <VStack spacing={0} paddingBottom="100px">
                <Text 
                    fontSize="3xl" 
                    fontWeight="600" 
                    textAlign="center" 
                    color="white"
                >
                    {stayTuned.title}
                </Text>
                <Text 
                    fontSize="sm" 
                    fontWeight="400" 
                    textAlign="center" 
                    color="white"
                >
                    {stayTuned.subTitle}
                </Text>
                <br />
                <Image src={stayTuned.bgImageName} width="200px" />
            </VStack>

            {show && <StartLeconPopOver data={{
                    show, 
                    xpos, 
                    ypos, 
                    isFuturLeson, 
                    completedLessons,
                    courseId
                }} 
            />}

        </Container>
    );
}

export default ListCoursesPage;