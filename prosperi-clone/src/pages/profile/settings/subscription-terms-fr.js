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
        Conditions d'abonnement
      </Text>
      <Text>
        <i>Académie Investor Academy,</i> un produit de AI Investor LIMITED
      </Text>
      <Text fontStyle="italic">
        Veuillez lire cet accord attentivement et attentivement. Le but de cet
        accord est d'établir les termes et conditions selon lesquels
        l'utilisateur obtient l'accès au matériel d'apprentissage de
        l'investissement.
      </Text>
      <Text>
        <b>1. Champ d'application </b>
        <br />
        1.1. Les dispositions des conditions d'abonnement régissent la relation
        entre AI Investor LIMITED, une entité juridique constituée en vertu des lois
        de la République de Chypre avec le numéro d'enregistrement HE429677,
        ayant son siège social à Georgiou A, 83, Shop 17, Potamos Germasogeias,
        4047, Limassol , la République de Chypre (le "nous", "notre", "notre" ou
        la "Société") et vous (le "vous", "le vôtre" ou l'"Utilisateur").
        <br />
        <br />
        <b>2. Conditions et frais d'abonnement</b>
        <br />
        2.1. Pour nos Services, nous pouvons proposer un abonnement d'essai
        payant (ci-après dénommé "l'offre de lancement") des fonctionnalités
        payantes supplémentaires et des plans d'abonnement (mensuel, annuel ou
        autre, selon l'option que vous sélectionnez au moment de l'achat). Nous
        pouvons également proposer des offres qui se renouvellent au plein tarif
        non remisé et d'autres offres susceptibles de vous intéresser.
        <br />
        2.2. Veuillez noter que si un abonnement d'essai payant ou des
        fonctionnalités payantes supplémentaires sont proposés pour le service,
        cela sera clairement indiqué sur l'écran de prix avant le paiement.
        <br />
        2.3. Les offres de lancement vous permettent d'accéder au Service
        pendant une période de temps, avec des détails spécifiés lorsque vous
        vous inscrivez à l'offre. Sauf si vous résiliez avant la fin de l'offre
        de lancement, votre accès au Service se poursuivra automatiquement et
        vous serez automatiquement facturé d'un prix indiqué sur l'écran de
        paiement pour un abonnement mensuel sans préavis. Il est en fin de
        compte de votre responsabilité de savoir quand l'abonnement d'essai
        payant prendra fin.
        <br />
        2.4. Après une offre de lancement, l'Utilisateur a accès à un plan
        d'abonnement (mensuel, annuel ou autre, selon l'option que vous
        sélectionnez au moment de l'achat) après paiement des services
        d'abonnement.
        <br />
        2.5. Les frais pour les services peuvent être facturés sur la base d'un
        abonnement ou d'un achat unique.
        <br />
        2.6. Les plans d'abonnement sont automatiquement renouvelés à la fin de
        chaque mois/année, sauf si vous annulez plus de 24 avant la fin de la
        période de facturation en cours. L'argent pour la prochaine période
        d'utilisation est débité 24 heures avant la fin de celle en cours.
        <br />
        2.7. Les prix et la quantité de Contenu numérique disponible via les
        services d'abonnement peuvent changer de temps à autre par territoire
        avec ou sans préavis clair (sauf si ces informations sont obligatoires
        en vertu de la loi applicable).
        <br />
        2.8. Nous vous donnerons un préavis raisonnable de ces changements de
        prix en publiant les nouveaux prix sur ou via le site Web et/ou en vous
        envoyant une notification par e-mail, ou de toute autre manière visible.
        Si vous ne souhaitez pas payer le nouveau prix, vous pouvez annuler
        l'abonnement applicable avant que le changement n'entre en vigueur.
        <br />
        2.9. Si vous avez des questions concernant les prix des abonnements, la
        période de renouvellement automatique ou les changements de prix,
        veuillez nous contacter directement à{" "}
        <a type="email" style={{ color: "blue" }}>
          support@Investor Academy.io
        </a>
      </Text>
      <br />
      <Text fontSize="26px" fontWeight="800">
        Contactez-nous
      </Text>
      <Text>
        AI Investor LIMITÉE
        <br />
        Georgiou A, 83, Boutique 17, Potamos Germasogeias
        <br />
        4047, Limassol, République de Chypre
        <br />
        HE429677
        <br />
        e-mail :{" "}
        <a type="email" style={{ color: "blue" }}>
          support@Investor Academy.io
        </a>
        <br />
        <br />
        Date de la dernière révision : 28 novembre 2022
        <br />
        ©AI Investor 2024 Tous droits réservés.
        <br />
      </Text>
    </Flex>
  );
}

export default SubscriptionTerms;
