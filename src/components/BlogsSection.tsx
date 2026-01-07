import { ArrowRight } from "lucide-react";

const blogs = [
  {
    title: "How AI is Revolutionizing Document Management for Enterprises",
    excerpt: "Discover how AI-powered solutions are transforming the way businesses handle document workflows and improve efficiency.",
    date: "Jan 5, 2026",
    category: "AI Trends",
  },
  {
    title: "Top 5 Fraud Prevention Strategies for Financial Services",
    excerpt: "Learn about the most effective strategies to protect your organization from document fraud and identity theft.",
    date: "Jan 3, 2026",
    category: "Security",
  },
  {
    title: "The Future of OCR: From Basic Extraction to AI-Driven Intelligence",
    excerpt: "Explore how OCR technology has evolved and what the future holds for intelligent document processing.",
    date: "Dec 28, 2025",
    category: "Technology",
  },
];

const BlogsSection = () => {
  return (
    <section id="blogs" className="section-padding bg-background relative">
      <div className="container-main">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-up">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Blogs
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Stay updated with the latest insights on AI document automation, fraud detection, and industry best practices.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {blogs.map((blog, index) => (
            <article
              key={blog.title}
              className="group bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-medium transition-all duration-300 hover:-translate-y-2 animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Placeholder Image */}
              <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 relative overflow-hidden">
                <div className="absolute inset-0 dot-pattern opacity-20" />
                <div className="absolute bottom-4 left-4">
                  <span className="px-3 py-1 bg-accent text-accent-foreground text-xs font-semibold rounded-full">
                    {blog.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6 space-y-4">
                <p className="text-xs text-muted-foreground">{blog.date}</p>
                <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                  {blog.title}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-3">
                  {blog.excerpt}
                </p>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:gap-3 transition-all"
                >
                  Read More <ArrowRight size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center gap-2 mt-12">
          <button className="w-10 h-10 rounded-full bg-primary text-primary-foreground font-semibold text-sm">
            1
          </button>
          <button className="w-10 h-10 rounded-full bg-muted text-muted-foreground font-semibold text-sm hover:bg-primary/10 transition-colors">
            2
          </button>
          <button className="w-10 h-10 rounded-full bg-muted text-muted-foreground font-semibold text-sm hover:bg-primary/10 transition-colors">
            3
          </button>
        </div>
      </div>
    </section>
  );
};

export default BlogsSection;
