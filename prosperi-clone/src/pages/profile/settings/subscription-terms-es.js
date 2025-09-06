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
        Términos de suscripción
      </Text>
      <Text>
        <i>Academia Investor Academy,</i> un producto de AI Investor LIMITED
      </Text>
      <Text fontStyle="cursiva">
        Por favor, lea este Acuerdo completa y cuidadosamente. El propósito de
        este Acuerdo es establecer los términos y condiciones bajo los cuales el
        Usuario obtiene acceso a los materiales de aprendizaje de inversión.
      </Text>
      <Text>
        <b>1. Ámbito de aplicación </b>
        <br />
        1.1. Las disposiciones de los términos de suscripción rigen la relación
        entre AI Investor LIMITED, una entidad legal constituida bajo las leyes de la
        República de Chipre con número de registro HE429677, con domicilio
        social en Georgiou A, 83, Shop 17, Potamos Germasogeias, 4047, Limassol
        , la República de Chipre (el "nosotros", "nos", "nuestro" o la
        "Compañía") y usted (el "usted", "suyo" o el "Usuario").
        <br />
        <br />
        <b>2. Términos y tarifas de suscripción</b>
        <br />
        2.1. Para nuestros Servicios, podemos ofrecer una suscripción de prueba
        pagada (en adelante, la "oferta de presentación") funciones pagas
        adicionales y planes de suscripción (mensual, anual o de otro tipo,
        según la opción que seleccione en el momento de la compra). También
        podemos ofrecer ofertas que renuevan al precio total sin descuento y
        otras ofertas que pueden ser interesantes para usted.
        <br />
        2.2. Tenga en cuenta que si se ofrece una suscripción de prueba paga o
        funciones pagas adicionales para el servicio, esto se indicará
        claramente en la pantalla de precios antes del pago.
        <br />
        2.3. Las ofertas introductorias le brindan acceso al Servicio por un
        período de tiempo, con detalles especificados cuando se registra para la
        oferta. A menos que cancele antes del final de la oferta introductoria,
        su acceso al Servicio continuará automáticamente y se le cobrará
        automáticamente el precio indicado en la pantalla de pago por un plan de
        suscripción mensual sin previo aviso. En última instancia, es su
        responsabilidad saber cuándo finalizará la suscripción de prueba paga.
        <br />
        2.4. Después de una oferta de lanzamiento, el Usuario obtiene acceso a
        un plan de suscripción (mensual, anual o de otro tipo, según la opción
        que seleccione en el momento de la compra) después del pago de los
        servicios de suscripción.
        <br />
        2.5. Las tarifas por los Servicios se pueden realizar por suscripción o
        por compra única.
        <br />
        2.6. Los planes de suscripción se renuevan automáticamente al final de
        cada mes/año, a menos que los canceles antes de las 24 horas antes del
        final del período de facturación actual. El dinero para el próximo
        período de uso se carga 24 horas antes del final del actual.
        <br />
        2.7. Los precios y la cantidad de Contenido digital disponible a través
        de los servicios de suscripción pueden cambiar de vez en cuando por
        territorio con o sin aviso claro (excepto cuando dicha información sea
        obligatoria según la ley aplicable).
        <br />
        2.8. Le daremos un aviso razonable de dichos cambios de precios
        publicando los nuevos precios en o a través del sitio web y/o enviándole
        una notificación por correo electrónico, o de otra manera destacada. Si
        no desea pagar el nuevo precio, puede cancelar la suscripción aplicable
        antes de que el cambio entre en vigencia.
        <br />
        2.9. Si tiene alguna pregunta en relación con los precios de
        suscripción, el período de renovación automática o los cambios de
        precios, comuníquese con nosotros directamente a{" "}
        <a type="email" style={{ color: "blue" }}>
          support@Investor Academy.io
        </a>
      </Text>
      <br />
      <Text fontSize="26px" fontWeight="800">
        Contáctenos
      </Text>
      <Text>
        AI Investor LIMITED
        <br />
        Georgiou A, 83, Tienda 17, Potamos Germasogeias
        <br />
        4047, Limassol, República de Chipre
        <br />
        HE429677
        <br />
        correo electrónico:{" "}
        <a type="email" style={{ color: "blue" }}>
          support@Investor Academy.io
        </a>
        <br />
        <br />
        Fecha de la última revisión: 28 de noviembre de 2022
        <br />
        ©AI Investor 2024 Todos los derechos reservados.
        <br />
      </Text>
    </Flex>
  );
}

export default SubscriptionTerms;
