import { Button } from "@/components/ui/button";
import aiDocumentEngine from "@/assets/ai-document-engine.png";
import workflowAutomation from "@/assets/workflow-automation.png";
import dataExtraction from "@/assets/data-extraction.png";

const products = [
  {
    tag: "DocuSim",
    title: "AI-Powered Document Similarity Engine",
    features: [
      "Deep semantic detection of signature discrepancies",
      "Identifies discrepancies and manipulation",
      "KYC ID verification using facial similarity",
    ],
    benefits: [
      "Reduce 100% manual eye comparison",
      "Enhanced document forgery detection",
    ],
    image: aiDocumentEngine,
    reverse: false,
  },
  {
    tag: "DocuPilot",
    title: "Streamline Document Workflows with Automation",
    features: [
      "Intelligent document routing and approval pipelines",
      "Advanced OCR with multilingual support",
      "Generate summary and store for easy access",
    ],
    benefits: [
      "Reduce manual workload by 95%",
      "Compliant with industry regulations",
    ],
    image: workflowAutomation,
    reverse: true,
  },
  {
    tag: "DocuExtract",
    title: "Extract, Validate, and Process Documents with Ease",
    features: [
      "OCR and AI-based document recognition",
      "Intelligent layout and structure extraction",
      "Bulk file to document types identification",
    ],
    benefits: [
      "Automate 80%+ document workflows",
      "Extract 50% faster with AI validation",
    ],
    image: dataExtraction,
    reverse: false,
  },
];

const ProductsSection = () => {
  return (
    <section id="products" className="section-padding bg-muted/30 relative">
      <div className="container-main">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-up">
          <p className="text-accent font-semibold mb-2">Features and benefits</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Our Products
          </h2>
        </div>

        {/* Products */}
        <div className="space-y-24">
          {products.map((product, index) => (
            <div
              key={product.tag}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                product.reverse ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Content */}
              <div
                className={`space-y-6 animate-fade-up ${
                  product.reverse ? "lg:order-2" : ""
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <span className="inline-block px-4 py-1.5 bg-accent/10 text-accent text-sm font-semibold rounded-full">
                  {product.tag}
                </span>
                <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                  {product.title}
                </h3>

                <div>
                  <p className="text-sm font-semibold text-foreground mb-3">Features:</p>
                  <ul className="space-y-2">
                    {product.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-sm font-semibold text-foreground mb-3">Benefits:</p>
                  <ul className="space-y-2">
                    {product.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-4 pt-4">
                  <Button variant="hero" size="default">
                    Learn More
                  </Button>
                  <Button variant="heroOutline" size="default">
                    Schedule Demo
                  </Button>
                </div>
              </div>

              {/* Image */}
              <div
                className={`relative animate-fade-up ${
                  product.reverse ? "lg:order-1" : ""
                }`}
                style={{ animationDelay: `${index * 100 + 100}ms` }}
              >
                <div className="relative rounded-2xl overflow-hidden shadow-large">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-auto"
                  />
                </div>
                {/* Decorative */}
                <div className="absolute -z-10 inset-0 bg-accent/5 rounded-2xl transform rotate-3" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
