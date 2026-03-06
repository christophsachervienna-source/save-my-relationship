import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const Impressum = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-primary py-8">
        <div className="container mx-auto px-6">
          <button
            onClick={() => navigate("/")}
            className="font-body text-primary-foreground/60 hover:text-primary-foreground text-sm mb-4 flex items-center gap-1 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>
          <h1 className="font-display text-3xl text-primary-foreground">
            Legal Notice
          </h1>
        </div>
      </div>

      <div className="container mx-auto px-6 py-16 max-w-2xl">
        <div className="prose prose-sm font-body text-muted-foreground space-y-6">
          <section>
            <h2 className="font-display text-xl text-foreground">
              Service Provider
            </h2>
            <p>
              Christoph Sacher
              <br />
              Relationship Coaching
              <br />
              Carrer l'Esperanca, 32
              <br />
              07590 Cala Agulla, Illes Balears
              <br />
              Spain
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-foreground">Contact</h2>
            <p>
              Email: office@christophsacher.com
              <br />
              Phone: +43 677 620 37 179
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-foreground">
              Responsible for Content
            </h2>
            <p>
              Christoph Sacher
              <br />
              Carrer l'Esperanca, 32
              <br />
              07590 Cala Agulla, Illes Balears
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-foreground">
              Disclaimer
            </h2>
            <p>
              The content of this website has been created with the utmost care.
              However, no guarantee can be given for the accuracy, completeness,
              or timeliness of the content.
            </p>
            <p>
              As the service provider, I am responsible for my own content on
              these pages in accordance with applicable law. However, I am not
              obligated to monitor transmitted or stored third-party information
              or to investigate circumstances that indicate unlawful activity.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl text-foreground">
              Copyright
            </h2>
            <p>
              The content and works on these pages created by the site operator
              are subject to copyright law. Reproduction, editing, distribution,
              and any kind of use beyond the limits of copyright law require the
              written consent of the author.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Impressum;
