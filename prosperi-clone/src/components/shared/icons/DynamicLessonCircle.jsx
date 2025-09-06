function DynamicLessonCircle({completedLessons}) {

    return (
        <svg id="svg" width="120" height="120" xmlns="http://www.w3.org/2000/svg" style={{position: "absolute"}}>
            <circle cx="60" cy="60" r="50" fill="transparent" stroke-width="8" stroke={ completedLessons >= 4 ? "#f7ce6c": "rgba(198, 199, 216, 0.7)"} stroke-dasharray="64.53981633974483 249.61944901923448" stroke-dashoffset="30" stroke-linecap="round"></circle>
            <circle cx="60" cy="60" r="50" fill="transparent" stroke-width="8" stroke={ completedLessons >= 1 ? "#f7ce6c": "rgba(198, 199, 216, 0.7)"} stroke-dasharray="64.53981633974483 249.61944901923448" stroke-dashoffset="265.6194490192345" stroke-linecap="round"></circle>
            <circle cx="60" cy="60" r="50" fill="transparent" stroke-width="8" stroke={ completedLessons >= 2 ? "#f7ce6c": "rgba(198, 199, 216, 0.7)"} stroke-dasharray="64.53981633974483 249.61944901923448" stroke-dashoffset="187.07963267948966" stroke-linecap="round"></circle>
            <circle cx="60" cy="60" r="50" fill="transparent" stroke-width="8" stroke={ completedLessons >= 3 ? "#f7ce6c": "rgba(198, 199, 216, 0.7)"} stroke-dasharray="64.53981633974483 249.61944901923448" stroke-dashoffset="108.53981633974483" stroke-linecap="round"></circle>
        </svg>
    );
}

export default DynamicLessonCircle;