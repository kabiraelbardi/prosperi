import { useQuestionnaire } from "@/context/Questionnaire";
import { useTranslation } from "@/context/Translation";
import { insertQuizData } from "@/services/QuestionnaireService";
import { createUser } from "@/services/UserService";
import { useRouter } from "next/router";
import { useState } from "react";
import PIWaitingForYouChart from "../animated-charts/PIWaitingForYouChart";

const { Flex, Icon, Image, Text, Button } = require("@chakra-ui/react");
const { MdOutlineKeyboardArrowLeft } = require("react-icons/md");

function PIWaitingForYou(props) {
	const [isLoading, setIsLoading] = useState(false);
	const router = useRouter();
	// translation
	const { t } = useTranslation();

	const { data } = useQuestionnaire();

	function goBackHandler() {
		props.stepBack();
	}

	async function sellingPageRedirect() {
		// create new User
		// inserting data into database
		let email = localStorage.getItem("lead");
		let isNewsSelect = localStorage.getItem("lead-news");
		// casting from string to boolean
		isNewsSelect == "true" ? (isNewsSelect = true) : (isNewsSelect = false);
		setIsLoading(true);
		await createUser(email, isNewsSelect)
			.then((res) => {
				// create an inactive account
				insertQuizData(email, data, res.user_id)
					.then((res) => {
						setIsLoading(false);
						// redirect to selling page after quiz data
						// is stored successfully
						router.replace("/selling-page");
					})
					.catch((err) => console.log("error : ", err));
			})
			.catch((err) => {
				console.log("error :", err);
			});
	}

	return (
		<>
			<Flex
				direction="column"
				justifyContent="center"
				alignItems="center"
			>
				<Flex
					alignItems="center"
					justifyContent="space-between"
					gap={20}
					marginTop="20px"
				>
					<Icon
						cursor="pointer"
						as={MdOutlineKeyboardArrowLeft}
						boxSize={9}
						color="gray.400"
						onClick={goBackHandler}
					/>
					<Image src="/brand/investor-academy-logo.svg" width="134px" />
					<div></div>
				</Flex>

				<Text
					fontSize="26px"
					fontWeight="800"
					textAlign="center"
					padding="0px 40px"
					marginTop="20px"
				>
					{t["your_4w"]} !
				</Text>

				<br />
				<Text fontSize="lg" fontWeight="800" textAlign="center">
					{t["your_isl"]}
				</Text>
				<br />
				<div style={{ minWidth: "100%", height: "400px", padding: "10px" }}>
					<PIWaitingForYouChart />
				</div>
			</Flex>

			<br />
			<Flex
				direction="column"
				justifyContent="center"
				alignItems="center"
			>
				{/* Next step Button */}
				<Button
					position="fixed"
					bottom="20px"
					width="300px"
					height="65px"
					backgroundColor="#2F4858"
					colorScheme="none"
					onClick={sellingPageRedirect}
					isLoading={isLoading}
				>
					{t["continue"]}
				</Button>
			</Flex>
		</>
	);
}

export default PIWaitingForYou;
