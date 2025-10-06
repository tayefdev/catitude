import FooterSocial from "./FooterSocial";

const ConnectWithUs = () => {
  return (
    <section className="py-16 px-6 bg-gradient-luxury">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-luxury-purple mb-2">Connect With Us</h2>
        <p className="text-muted-foreground text-sm mb-8">Stay connected with us on social media</p>
        <FooterSocial />
      </div>
    </section>
  );
};

export default ConnectWithUs;