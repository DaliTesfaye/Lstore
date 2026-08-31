import * as React from "react";
import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Link,
  Preview,
  Text,
  Section,
  Button,
} from "@react-email/components";

interface OrderConfirmationEmailProps {
  customerName: string;
  orderCode: string;
  totalAmount: number;
  verificationLink: string;
}

export const OrderConfirmationEmail = ({
  customerName,
  orderCode,
  totalAmount,
  verificationLink,
}: OrderConfirmationEmailProps) => {
  return (
    <Html>
      <Head />
      <Preview>Confirmez votre commande LSTORE ({orderCode})</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={h1}>LSTORE.TN</Heading>
          
          <Text style={text}>Bonjour {customerName},</Text>
          <Text style={text}>
            Merci pour votre commande <strong>{orderCode}</strong> d'un montant de <strong>{totalAmount} TND</strong>.
          </Text>
          
          <Text style={text}>
            Pour procéder au paiement et recevoir votre commande, veuillez valider votre adresse email en cliquant sur le bouton ci-dessous :
          </Text>

          <Section style={buttonContainer}>
            <Button style={button} href={verificationLink}>
              Confirmer ma commande
            </Button>
          </Section>

          <Text style={muted}>
            Si vous n'avez pas passé cette commande, vous pouvez ignorer cet email.
          </Text>
          
          <Text style={footer}>
            LSTORE.TN — Votre destination gaming en Tunisie.
          </Text>
        </Container>
      </Body>
    </Html>
  );
};

// Styles
const main = {
  backgroundColor: "#09090b",
  fontFamily:
    '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Oxygen-Sans,Ubuntu,Cantarell,"Helvetica Neue",sans-serif',
};

const container = {
  margin: "0 auto",
  padding: "40px 20px",
  maxWidth: "560px",
};

const h1 = {
  color: "#22d3ee",
  fontSize: "32px",
  fontWeight: "900",
  textAlign: "center" as const,
  margin: "0 0 30px",
  letterSpacing: "-1px",
};

const text = {
  color: "#f4f4f5",
  fontSize: "15px",
  lineHeight: "24px",
  marginBottom: "16px",
};

const buttonContainer = {
  textAlign: "center" as const,
  margin: "32px 0",
};

const button = {
  backgroundColor: "#22d3ee",
  borderRadius: "8px",
  color: "#09090b",
  fontSize: "14px",
  fontWeight: "bold",
  textDecoration: "none",
  textAlign: "center" as const,
  display: "inline-block",
  padding: "14px 32px",
};

const muted = {
  color: "#a1a1aa",
  fontSize: "13px",
  lineHeight: "20px",
  marginTop: "32px",
};

const footer = {
  color: "#52525b",
  fontSize: "12px",
  textAlign: "center" as const,
  marginTop: "48px",
};

export default OrderConfirmationEmail;
