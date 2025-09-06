import { Flex, Text } from "@chakra-ui/react";

function SubscriptionTerms() {
  return (
    <Flex
    padding="20px"
      backgroundColor="#fff"
      marginBottom="40px"
      direction="column"
      gap={5}
    >
      <Text fontSize="35px" fontWeight="600">
        Subscription Terms
      </Text>
      <Text>
        <i>Investor Academy academy,</i> a product of AI Investor LIMITED
      </Text>
      <Text fontStyle="italic">
        Please read this Agreement thoroughly and carefully. The purpose of this
        Agreement is to establish the terms and conditions under which the User
        obtains access to the investment learning materials.
      </Text>
      <Text>
        <b>1. Scope of Application </b>
        <br />
        1.1. The provisions of the Subscription terms govern the relationship
        between the AI Investor LIMITED, a legal entity incorporated under the laws
        of the Republic of Cyprus with registration number HE429677, having its
        registered office at Georgiou A, 83, Shop 17, Potamos Germasogeias,
        4047, Limassol, the Republic of Cyprus (the "we", "us", "our" or the
        "Company") and you (the "you", “yours’ or the "User").
        <br />
        <br />
        <b>2. Subscription terms and fees</b>
        <br />
        2.1. For our Services, we may offer a paid trial subscription
        (hereinafter referred to as the "introductory offer") additional paid
        features, and subscription plans (monthly, annually, or otherwise,
        depending on the option you select at the time of purchase). We may also
        provide offers that renew at the full not discounted price and other
        offers that may be interesting for you.
        <br />
        2.2. Please note that if a paid trial subscription or additional paid
        features are offered for the service, this will be clearly indicated on
        the price screen prior to checkout.
        <br />
        2.3. Introductory offers provide you access to the Service for a period
        of time, with details specified when you sign up for the offer. Unless
        you cancel before the end of the introductory offer, your access to the
        Service will automatically continue and you will be automatically
        charged a price indicated on the payment screen for a monthly
        subscription plan without notice. It is ultimately your responsibility
        to know when the paid trial subscription will end.
        <br />
        2.4. After an introductory offer, the User gets access to a subscription
        plan (monthly, annually, or otherwise, depending on the option you
        select at the time of purchase) after payment for subscription services.
        <br />
        2.5. Fees for Services can be made on a subscription or one-time
        purchase basis.
        <br />
        2.6. Subscription plans are automatically renewed at the end of each
        month/year unless you cancel earlier than 24 before the end of the
        current billing period. Money for the next period of use is debited 24
        hours before the end of the current one.
        <br />
        2.7. The prices and the amount of Digital Content available through
        subscription services may change from time to time by territory with or
        without clear notice (except where such information is mandatory under
        applicable law).
        <br />
        2.8. We will give you reasonable notice of any such pricing changes by
        posting the new prices on or through the website and/or by sending you
        an e-mail notification, or in other prominent way. If you do not wish to
        pay the new price, you can cancel the applicable subscription prior to
        the change going into effect.
        <br />
        2.9. If you have any questions in relation to the subscription prices,
        auto-renewal period or price changes, please contact us directly at{" "}
        <a type="email" style={{ color: "blue" }}>
          support@Investor Academy.io
        </a>
      </Text>
      <br />
      <Text fontSize="26px" fontWeight="800">
        Contact us
      </Text>
      <Text>
        AI Investor LIMITED
        <br />
        Georgiou A, 83, Shop 17, Potamos Germasogeias
        <br />
        4047, Limassol, the Republic of Cyprus
        <br />
        HE429677
        <br />
        email:{" "}
        <a type="email" style={{ color: "blue" }}>
          support@Investor Academy.io
        </a>
        <br />
        <br />
        Date of Last Revision: November 28th, 2022
        <br />
        ©AI Investor 2024 All rights reserved.
        <br />
      </Text>
    </Flex>
  );
}

export default SubscriptionTerms;
