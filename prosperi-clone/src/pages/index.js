import HeaderQuizv2 from "@/components/layouts/HeaderQuizv2";
import AgeDesign from "@/components/questionnaire-v2/answers-designs/AgeDesign";
import GenderDesign from "@/components/questionnaire-v2/answers-designs/GenderDesign";
import ContinueQuizPage from "@/components/questionnaire-v2/stoppages/ContinueQuizPage";
import { addVisitorLocationData, getVisitorLocationData } from "@/services/VisitorService";
import { LANGUAGES } from "@/utils/statics";
import { Container, Flex } from "@chakra-ui/react";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export default function Home() {

  const router = useRouter();
  const { placement, lang } = router.query;
  const [step, setStep] = useState(0);
  const [gender, setGender] = useState(null);
  const nextStep = () => setStep(p => p+1);

  /**
   * go to collect other infos
   * @param {string} gender 
   */
  function nextStepHandler(gender) {
    if(step == 2) {
      router.push("/quiz");
    } else {
      if(gender) {
        setGender(gender)
      }
      nextStep();
    }
  }

  // send data to the server to store
  // a new visitor comming event
  function storeVisitorData() {
    getVisitorLocationData()
    .then(res => {
      if(placement) {
        res['channel'] = placement;
      } else {
        res['channel'] = 'organic';
      }
      addVisitorLocationData(
        res.channel,
        res.city, 
        res.country, 
        res.region, 
        res.time_zone, 
        res.latitude, 
        res.longitude
      )
      .then(res => console.log("visitor data collected"))
      .catch(err => console.log(err));
    })
    .catch(err => console.log(err));
  }

  function switchLanguage() {
    if(LANGUAGES.hasOwnProperty(lang)) {
      localStorage.setItem('language', LANGUAGES[lang]);
    }
  }

  useEffect(() => {
    // if router get the last value should get
    if(router.isReady) {
      // if local storage don't have an item "visted-at"
      // that means that it's the first user visit of the page ever
      const visited_at = localStorage.getItem('visited-at');
      if(!visited_at) {
        // preparing next day midnight Date (unix)
        let next_time_stamp = new Date();
        next_time_stamp = next_time_stamp.setHours(24, 0, 0, 0);
        localStorage.setItem('visited-at', next_time_stamp);
        // store visitor data
        storeVisitorData();
      } else {
        if(new Date() >= visited_at) {
          // store visitor data
          storeVisitorData();
        }
      }
      
      // showing the corresponding language to the visitor based on query lang="fr"
      switchLanguage();
      
    }
  }, [router.isReady]);


  return (
    <Flex direction="column" backgroundColor="#fff" gap={5}>
      {step!=2 && <HeaderQuizv2 />}
      { 
        step==0? <GenderDesign nextStep={nextStepHandler} />: 
        step ==1? <AgeDesign gender={gender} nextStep={nextStepHandler} />: <ContinueQuizPage gender={gender} nextStep={nextStepHandler} />
      }
    </Flex>
  )
}