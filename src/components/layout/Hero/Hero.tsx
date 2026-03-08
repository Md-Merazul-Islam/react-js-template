import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Hero = () => {
    return (
        <section className="relative bg-background overflow-hidden pt-16 md:pt-20 lg:pt-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="mx-auto max-w-3xl text-center">
                    <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-6xl mb-6">
                        Manage your tasks with <span className="text-primary">AmarTodo</span>
                    </h1>
                    <p className="mt-4 text-lg leading-8 text-muted-foreground mb-8">
                        Stay organized, focused, and get more done with our intuitive and powerful todo list application.
                        Designed for simplicity and built for productivity.
                    </p>
                    <div className="mt-10 flex items-center justify-center gap-x-6">
                        <Button size="lg" asChild>
                            <Link to="/signup">Get started for free</Link>
                        </Button>
                        <Button variant="outline" size="lg" asChild>
                            <Link to="/features">Learn more <span aria-hidden="true">→</span></Link>
                        </Button>
                    </div>
                </div>
            </div>

            {/* Abstract Background Element - Optional */}
            <div className="absolute top-0 left-1/2 -z-10 -translate-x-1/2 transform-gpu blur-3xl" aria-hidden="true">
                <div className="aspect-[1155/678] w-[68.5625rem] bg-gradient-to-tr from-primary/40 to-secondary/40 opacity-30 sm:w-[72.1875rem]" style={{ clipPath: "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)" }}></div>
            </div>
        </section>
    );
};

export default Hero;
