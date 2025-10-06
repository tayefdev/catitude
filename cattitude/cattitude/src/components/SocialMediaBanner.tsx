import FooterSocial from "./FooterSocial";
const SocialMediaBanner = () => {
  return <section className="py-12 px-6 bg-gradient-to-br from-background via-background/95 to-background/90">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-luxury mb-4 font-poppins">Connect With Us</h2>
          <p className="text-muted-foreground text-lg font-poppins">Follow us on social media for the latest updates.</p>
        </div>
        
        <div className="flex justify-center">
          <FooterSocial size="large" />
        </div>
      </div>
    </section>;
};
export default SocialMediaBanner;