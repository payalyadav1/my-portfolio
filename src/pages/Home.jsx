import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
    Github,
    Linkedin,
    Mail,
    Phone,
    MapPin,
    ChevronDown,
    Code,
    Terminal,
    CheckCircle,
    Download,
    ExternalLink,
    Calendar,
    Briefcase,
    GraduationCap
} from 'lucide-react';
import { Badge } from 'lucide-react';

export default function Home() {
    const [activeSection, setActiveSection] = useState('home');

    useEffect(() => {
        const handleScroll = () => {
            const sections = ['home', 'about', 'skills', 'experience', 'projects', 'education', 'resume', 'contact'];
            const current = sections.find(section => {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    return rect.top <= 100 && rect.bottom >= 100;
                }
                return false;
            });
            if (current) setActiveSection(current);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <div className="min-h-screen bg-[#0a0f1e] text-white">
            {/* Header */}
            <header className="fixed top-0 left-0 right-0 z-50 bg-[#0a0f1e]/95 backdrop-blur-sm border-b border-gray-800">
                <div className="container mx-auto px-6 py-4 flex items-center justify-between">
                    <div className="text-2xl font-bold text-orange-500">PY</div>
                    <nav className="hidden md:flex items-center gap-8">
                        {['About', 'Skills', 'Experience', 'Projects', 'Education', 'Resume', 'Contact'].map((item) => (
                            <button
                                key={item}
                                onClick={() => scrollToSection(item.toLowerCase())}
                                className={`text-sm font-medium transition-colors hover:text-orange-500 ${activeSection === item.toLowerCase() ? 'text-orange-500' : 'text-gray-300'
                                    }`}
                            >
                                {item}
                            </button>
                        ))}
                    </nav>
                </div>
            </header>

            {/* Hero Section */}
            <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-20">
                <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-8">
                        {/* <div className="inline-block px-4 py-2 bg-gray-800/50 rounded-lg border border-gray-700">
              <Terminal className="inline w-4 h-4 mr-2 text-orange-500" />
              <span className="text-sm text-gray-400"></span>
            </div> */}

                        <div>
                            <h1 className="text-5xl md:text-7xl font-bold mb-4">
                                Hi, I'm <span className="text-orange-500">Payal Yadav</span>
                            </h1>
                            {/* <div className="flex items-center gap-2 text-xl md:text-2xl text-gray-400 mb-6">
                                <span>MERN Stack Developer</span>
                                <span className="animate-pulse">|</span>
                            </div> */}
                            <div className="flex flex-col text-xl md:text-2xl text-gray-400 mb-6">
                                <div className="flex items-center gap-2">
                                    <span>MERN Stack Developer</span>
                                    <span className="animate-pulse">|</span>
                                </div>

                                <span className="text-gray-400">
                                    I build modern, responsive websites for businesses.
                                </span>
                            </div>
                            <p className="text-lg text-gray-400 leading-relaxed">
                                Crafting elegant digital experiences with <span className="text-orange-500 font-semibold">React</span>,
                                <span className="text-green-500 font-semibold"> Node.js</span>, and
                                <span className="text-purple-500 font-semibold"> modern web technologies</span>.
                                Turning ideas into reality, one line of code at a time.
                            </p>
                        </div>

                        <div className="flex flex-col items-center gap-8">
                            {/* Stats Section */}
                            <div className="flex flex-wrap mr-60 gap-8">
                                <div className="text-center bg-gray-900 p-2 rounded-lg shadow-md w-36 h-23">
                                    <div className="text-4xl font-bold text-orange-500">6+</div>
                                    <div className="text-sm text-gray-400 mt-1">Months Exp</div>
                                </div>
                                <div className="text-center bg-gray-900 p-2 rounded-lg shadow-md w-36 h-23">
                                    <div className="text-4xl font-bold text-orange-500">2</div>
                                    <div className="text-sm text-gray-400 mt-1">Major Projects</div>
                                </div>
                                <div className="text-center bg-gray-900 p-2 rounded-lg shadow-md w-36 h-23">
                                    <div className="text-4xl font-bold text-orange-500">15+</div>
                                    <div className="text-sm text-gray-400 mt-1">Technologies</div>
                                </div>
                            </div>

                            {/* Buttons Section */}
                            <div className="flex flex-wrap gap-6 mt-4 mr-80">
                                <button
                                    className="px-14 py-3 text-white bg-orange-500 rounded-lg hover:bg-orange-600 transition duration-300"
                                    onClick={() => scrollToSection('projects')}
                                >
                                    View My Work
                                </button>
                                <button
                                    className="px-11 py-3 text-black border border-gray-800 hover:border-[#fa9526] rounded-lg bg-white hover:bg-gray-300 transition duration-300"
                                    onClick={() => scrollToSection('contact')}
                                >
                                    Get In Touch
                                </button>
                            </div>
                        </div>

                        <div className='flex gap-[55%]'>

                            <div className="flex gap-4">
                                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="w-15 h-15 rounded-xl bg-gray-800/50 border border-gray-700 flex items-center justify-center hover:bg-gray-700 transition-colors">
                                    <Github className="w-5 h-5" />
                                </a>
                                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-15 h-15 rounded-xl bg-gray-800/50 border border-gray-700 flex items-center justify-center hover:bg-gray-700 transition-colors">
                                    <Linkedin className="w-5 h-5" />
                                </a>
                                <a href="mailto:your@email.com" className="w-15 h-15 rounded-xl bg-gray-800/50 border border-gray-700 flex items-center justify-center hover:bg-gray-700 transition-colors">
                                    <Mail className="w-5 h-5" />
                                </a>
                            </div>

                            <div className="flex items-center gap-2 text-sm text-gray-400">
                                <MapPin className="w-4 h-4" />
                                <span>Jaipur, India</span>
                            </div>
                        </div>

                    </div>

                    <div className="hidden md:block">
                        <div className="bg-[#1a1f35] rounded-xl border border-gray-700 p-6 shadow-2xl">
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                <span className="ml-4 text-sm text-gray-400">developer.js</span>
                            </div>
                            <pre className="text-sm text-gray-300 font-mono leading-relaxed">
                                <code>
                                    {`const developer = {
  name: "Payal Yadav",
  role: "MERN Stack Developer",
  location: "Jaipur, India",
  skills: ["React", "Node.js", "MongoDB"],
  passion: "Building Amazing Apps"
};`}
                                </code>
                            </pre>
                            <div className="mt-4 flex items-center gap-2 text-green-400">
                                <CheckCircle className="w-4 h-4" />
                                <span className="text-sm">Ready to build amazing things!</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="absolute bottom-1 left-1/2 -translate-x-1/2 text-center">
                    <div className="text-sm text-gray-400 mb-2">Scroll to explore</div>
                    <ChevronDown className="w-6 h-6 text-orange-500 animate-bounce mx-auto" />
                </div>
            </section>

            {/* About Section */}
            <section id="about" className="py-20 px-6 bg-[#0d1424]">
                <div className="container mx-auto">

                    <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
                        <span className="text-white relative inline-block">
                            About
                            <div className="absolute -bottom-3 left-18 w-25  h-1 bg-orange-500"></div>
                        </span>
                        <span className="text-white"> Me</span>
                    </h2>
                    <div className="grid md:grid-cols-2 gap-12 items-center">


                        <div className="space-y-8">
                            <p className="text-lg text-gray-400 leading-relaxed">
                                I am a Frontend Developer currently
                                pursuing a <span className="text-white font-semibold">BCA degree</span> and working as an intern at{" "}
                                <span className="text-orange-500 font-semibold">
                                    WE RNS IT Solutions Pvt. Ltd.
                                </span>
                                .
                            </p>

                            <p className="text-lg text-gray-400 leading-relaxed">
                                With 6 months of hands-on experience on live projects, I’ve developed strong
                                skills in programming, problem-solving, and modern web technologies. I am
                                passionate about learning new tools and consistently improving my craft.
                            </p>

                            <p className="text-lg text-gray-400 leading-relaxed">
                                My focused goal is to become a highly skilled{" "}
                                <span className="text-orange-500 font-semibold">
                                    MERN Stack Developer
                                </span>
                                ,   and help businesses build fast, modern, and user-friendly web applications that improve their
                                online presence.
                            </p>


                        </div>



                        <div className="grid grid-cols-1">
                            <div className="w-[100vw] h-[50vh] max-w-sm mx-auto p-8 rounded-3xl relative"
                                style={{
                                    background: "linear-gradient(145deg, #0b1220, #0d162c)",
                                    boxShadow:
                                        "10px 10px 25px #070b15, -10px -10px 25px #101a35, 0 0 30px rgba(255, 128, 0, 0.25)"
                                }}
                            >

                                <div
                                    className="absolute inset-0 rounded-3xl opacity-20"
                                    style={{
                                        backgroundImage:
                                            "url('https://www.transparenttextures.com/patterns/cubes.png')",
                                        backgroundSize: "120px"
                                    }}
                                ></div>

                                <div className="relative z-10 flex flex-col items-center justify-center py-20 space-y-3">

                                    <h2 className="text-6xl font-bold text-orange-500 drop-shadow-lg">
                                        6+
                                    </h2>

                                    <p className="text-gray-300 text-lg font-medium -mt-2">
                                        Months of
                                    </p>

                                    <p className="text-orange-400 text-xl font-semibold">
                                        Experience
                                    </p>

                                    <div className="flex items-center justify-center gap-2 mt-4">
                                        <span className="w-2 h-2 bg-orange-400 rounded-full"></span>
                                        <span className="w-2 h-2 bg-orange-400 rounded-full"></span>
                                        <span className="w-2 h-2 bg-orange-400 rounded-full"></span>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </section>

            {/* Skills Section */}
            <section id="skills" className="py-20 px-6">
                <div className="container mx-auto">
                    <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
                        Skills & <span className="text-orange-500">Expertise</span>
                    </h2>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <Card className="bg-[#1a1f35] border-gray-700">
                            <CardHeader>
                                <CardTitle className="text-orange-500">Frontend Development</CardTitle>
                            </CardHeader>
                            <CardContent className="flex flex-wrap gap-2">
                                {['React.js', 'HTML', 'CSS', 'Tailwind CSS', 'Bootstrap', 'MUI', 'Shadcn UI', 'Redux Toolkit', 'API Integration', 'State Management', 'Authentication'].map(skill => (
                                    <Badge key={skill} variant="secondary" className="bg-gray-800 text-gray-300 border-gray-600">
                                        {skill}
                                    </Badge>
                                ))}
                            </CardContent>
                        </Card>

                        <Card className="bg-[#1a1f35] border-gray-700">
                            <CardHeader>
                                <CardTitle className="text-orange-500">Backend Development</CardTitle>
                            </CardHeader>
                            <CardContent className="flex flex-wrap gap-2">
                                {['Node.js', 'Express.js', 'REST APIs', 'Swagger APIs', 'TypeScript', 'JWT', 'Bcrypt', 'Redis', 'Triggers'].map(skill => (
                                    <Badge key={skill} variant="secondary" className="bg-gray-800 text-gray-300 border-gray-600">
                                        {skill}
                                    </Badge>
                                ))}
                            </CardContent>
                        </Card>

                        <Card className="bg-[#1a1f35] border-gray-700">
                            <CardHeader>
                                <CardTitle className="text-orange-500">Database Technologies</CardTitle>
                            </CardHeader>
                            <CardContent className="flex flex-wrap gap-2">
                                {['MongoDB', 'PostgreSQL', 'Sequelize ORM', 'Prisma ORM'].map(skill => (
                                    <Badge key={skill} variant="secondary" className="bg-gray-800 text-gray-300 border-gray-600">
                                        {skill}
                                    </Badge>
                                ))}
                            </CardContent>
                        </Card>

                        <Card className="bg-[#1a1f35] border-gray-700">
                            <CardHeader>
                                <CardTitle className="text-orange-500">Programming Languages</CardTitle>
                            </CardHeader>
                            <CardContent className="flex flex-wrap gap-2">
                                {['JavaScript', 'C++'].map(skill => (
                                    <Badge key={skill} variant="secondary" className="bg-gray-800 text-gray-300 border-gray-600">
                                        {skill}
                                    </Badge>
                                ))}
                            </CardContent>
                        </Card>

                        <Card className="bg-[#1a1f35] border-gray-700">
                            <CardHeader>
                                <CardTitle className="text-orange-500">Deployment & Hosting</CardTitle>
                            </CardHeader>
                            <CardContent className="flex flex-wrap gap-2">
                                {['Vercel', 'Docker'].map(skill => (
                                    <Badge key={skill} variant="secondary" className="bg-gray-800 text-gray-300 border-gray-600">
                                        {skill}
                                    </Badge>
                                ))}
                            </CardContent>
                        </Card>

                        <Card className="bg-[#1a1f35] border-gray-700">
                            <CardHeader>
                                <CardTitle className="text-orange-500">Tools & Version Control</CardTitle>
                            </CardHeader>
                            <CardContent className="flex flex-wrap gap-2">
                                {['Git', 'GitHub', 'Postman', 'VS Code', 'Hoppscotch', 'Requestly'].map(skill => (
                                    <Badge key={skill} variant="secondary" className="bg-gray-800 text-gray-300 border-gray-600">
                                        {skill}
                                    </Badge>
                                ))}
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Experience Section */}
            <section id="experience" className="py-20 px-6 bg-[#0d1424]">
                <div className="container mx-auto">
                    <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
                        Professional <span className="text-orange-500">Experience</span>
                    </h2>

                    <Card className="max-w-4xl mx-auto bg-[#1a1f35] border-gray-700">
                        <CardHeader>
                            <div className="flex items-start justify-between">
                                <div>
                                    <CardTitle className="text-2xl text-orange-500">Software Developer Intern</CardTitle>
                                    <p className="text-lg text-gray-300 mt-2">WE RNS IT Solutions Pvt. Ltd.</p>
                                </div>
                                <Briefcase className="w-8 h-8 text-orange-500" />
                            </div>
                            <div className="flex items-center gap-4 text-gray-400 mt-4">
                                <div className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4" />
                                    <span>September 2024 – Present</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <MapPin className="w-4 h-4" />
                                    <span>Jaipur, India</span>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <div className="flex items-start gap-3">
                                <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                                <p className="text-gray-400">Contributed to both frontend and backend development of web applications</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                                <p className="text-gray-400">Collaborated with the team and followed clean coding and best development practices</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                                <p className="text-gray-400">Learned new technologies and applied them in real tasks</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                                <p className="text-gray-400">Gained hands-on experience working on live projects with real-world impact</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </section>

            {/* Projects Section */}
            <section id="projects" className="py-20 px-6">
                <div className="container mx-auto">
                    <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
                        Featured <span className="text-orange-500">Projects</span>
                    </h2>

                    <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                        <Card className="bg-[#1a1f35] border-gray-700 hover:border-orange-500 transition-all">
                            <CardHeader>
                                <div className="flex items-start justify-between mb-4">
                                    <CardTitle className="text-2xl text-orange-500">CodeAstra</CardTitle>
                                    <Badge variant="secondary" className="bg-green-500/20 text-green-400 border-green-500/30">
                                        October 2024 - Present
                                    </Badge>
                                </div>
                                <p className="text-gray-400">
                                    An open-source AI chat platform similar to BASE44. Contributed to both frontend and backend development,
                                    focusing on UI development, API implementation, model routing, and overall architectural improvements.
                                </p>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div>
                                    <h4 className="text-sm font-semibold text-orange-500 mb-2">Key Contributions:</h4>
                                    <ul className="space-y-2 text-sm text-gray-400">
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                            <span>Implemented microservices architecture and versioning</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                            <span>Developed proxy middleware for efficient request handling</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                            <span>Applied Atomic Design Pattern for scalable components</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                            <span>Worked with Diff utilities and API orchestration</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                            <span>Enhanced code comparison techniques</span>
                                        </li>
                                    </ul>
                                </div>
                                <div>
                                    <h4 className="text-sm font-semibold text-orange-500 mb-2">Technologies Used:</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {['React.js', 'Node.js', 'Express.js', 'Microservices', 'API Orchestration', 'Atomic Design', 'Shadcn UI', 'Tailwind CSS'].map(tech => (
                                            <Badge key={tech} variant="outline" className="border-gray-600 text-gray-300">
                                                {tech}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="bg-[#1a1f35] border-gray-700 hover:border-orange-500 transition-all">
                            <CardHeader>
                                <div className="flex items-start justify-between mb-4">
                                    <CardTitle className="text-2xl text-orange-500">Intellix 360</CardTitle>
                                    <Badge variant="secondary" className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                                        Feb 2024 - Oct 2024
                                    </Badge>
                                </div>
                                <p className="text-gray-400">
                                    An online education platform where I contributed to both frontend and backend development.
                                    Worked on UI improvements, API development, data handling, and overall system enhancement.
                                </p>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div>
                                    <h4 className="text-sm font-semibold text-orange-500 mb-2">Key Contributions:</h4>
                                    <ul className="space-y-2 text-sm text-gray-400">
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                            <span>Developed APIs for course management and user authentication</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                            <span>Implemented database triggers to automate workflows</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                            <span>Optimized data handling with PostgreSQL and Redis</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                            <span>Built reusable UI components with modern frameworks</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                            <span>Integrated Sequelize and Prisma ORMs</span>
                                        </li>
                                    </ul>
                                </div>
                                <div>
                                    <h4 className="text-sm font-semibold text-orange-500 mb-2">Technologies Used:</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {['React.js', 'Node.js', 'PostgreSQL', 'Redis', 'TypeScript', 'Prisma ORM', 'Sequelize ORM', 'Tailwind CSS', 'Shadcn UI', 'Redux Toolkit', 'Layered Architecture'].map(tech => (
                                            <Badge key={tech} variant="outline" className="border-gray-600 text-gray-300">
                                                {tech}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Education Section */}
            <section id="education" className="py-20 px-6 bg-[#0d1424]">
                <div className="container mx-auto">
                    <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
                        Education & <span className="text-orange-500">Courses</span>
                    </h2>

                    <div className="max-w-4xl mx-auto space-y-8">
                        <div>
                            <h3 className="text-2xl font-bold text-orange-500 mb-6">Academic Background</h3>
                            <div className="space-y-4">
                                <Card className="bg-[#1a1f35] border-gray-700">
                                    <CardHeader>
                                        <div className="flex items-start justify-between">
                                            <div className="flex items-start gap-4">
                                                <GraduationCap className="w-8 h-8 text-orange-500 mt-1" />
                                                <div>
                                                    <CardTitle className="text-xl text-gray-300">Bachelor of Computer Applications (BCA)</CardTitle>
                                                    <p className="text-gray-400 mt-1">University of Technology</p>
                                                    <div className="flex items-center gap-4 text-sm text-gray-500 mt-2">
                                                        <span>July 2023 – June 2026</span>
                                                        <span>•</span>
                                                        <span>Jaipur, India</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <Badge variant="secondary" className="bg-green-500/20 text-green-400 border-green-500/30">
                                                In Progress
                                            </Badge>
                                        </div>
                                    </CardHeader>
                                </Card>

                                <Card className="bg-[#1a1f35] border-gray-700">
                                    <CardHeader>
                                        <div className="flex items-start justify-between">
                                            <div className="flex items-start gap-4">
                                                <GraduationCap className="w-8 h-8 text-orange-500 mt-1" />
                                                <div>
                                                    <CardTitle className="text-xl text-gray-300">12th Grade</CardTitle>
                                                    <p className="text-gray-400 mt-1">Ravinder Memoria I Senior Secondary School</p>
                                                    <div className="flex items-center gap-4 text-sm text-gray-500 mt-2">
                                                        <span>July 2022 – July 2023</span>
                                                        <span>•</span>
                                                        <span>Nagal Bharda Chomu ,Jaipur</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <Badge variant="secondary" className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                                                Completed
                                            </Badge>
                                        </div>
                                    </CardHeader>
                                </Card>

                                <Card className="bg-[#1a1f35] border-gray-700">
                                    <CardHeader>
                                        <div className="flex items-start justify-between">
                                            <div className="flex items-start gap-4">
                                                <GraduationCap className="w-8 h-8 text-orange-500 mt-1" />
                                                <div>
                                                    <CardTitle className="text-xl text-gray-300">10th Grade</CardTitle>
                                                    <p className="text-gray-400 mt-1">Adarsh Senior Secondary School</p>
                                                    <div className="flex items-center gap-4 text-sm text-gray-500 mt-2">
                                                        <span>July 2020 - July 2021</span>
                                                        <span>•</span>
                                                        <span>Dhavali,Jaipur</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <Badge variant="secondary" className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                                                Completed
                                            </Badge>
                                        </div>
                                    </CardHeader>
                                </Card>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-2xl font-bold text-orange-500 mb-6">Professional Training</h3>
                            <Card className="bg-[#1a1f35] border-gray-700">
                                <CardHeader>
                                    <div className="flex items-start gap-4">
                                        <GraduationCap className="w-8 h-8 text-orange-500 mt-1" />
                                        <div className="flex-1">
                                            <CardTitle className="text-xl text-gray-300">Software Development</CardTitle>
                                            <p className="text-gray-400 mt-1">TIPS-G: Get Guaranteed Placements</p>
                                            <div className="flex items-center gap-4 text-sm text-gray-500 mt-2">
                                                <span>May 2023 – November 2025</span>
                                                <span>•</span>
                                                <span>Jaipur, India</span>
                                            </div>
                                            <p className="text-gray-400 mt-4">
                                                Intensive 2-year program covering full-stack development with hands-on projects
                                            </p>
                                        </div>
                                    </div>
                                </CardHeader>
                            </Card>
                        </div>
                    </div>
                </div>
            </section>

            {/* Resume Section */}
            <section id="resume" className="py-20 px-6">
                <div className="container mx-auto">
                    <h2 className="text-4xl md:text-5xl font-bold text-center mb-8">
                        Get My <span className="text-orange-500">Resume</span>
                    </h2>
                    <p className="text-center text-gray-400 mb-16 max-w-2xl mx-auto">
                        Complete professional profile with detailed skills, experience, and projects
                    </p>

                    <Card className="max-w-4xl mx-auto bg-[#1a1f35] border-gray-700">
                        <CardHeader>
                            <div className="flex items-start justify-between">
                                <div>
                                    <CardTitle className="text-2xl text-gray-300">Professional Resume</CardTitle>
                                    <p className="text-gray-400 mt-2">MERN Stack Developer</p>
                                </div>
                                <Download className="w-8 h-8 text-orange-500" />
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div className="text-center p-4 bg-gray-800/50 rounded-lg">
                                    <div className="text-2xl font-bold text-orange-500">PDF</div>
                                    <div className="text-sm text-gray-400">Format</div>
                                </div>
                                <div className="text-center p-4 bg-gray-800/50 rounded-lg">
                                    <div className="text-2xl font-bold text-orange-500">2024</div>
                                    <div className="text-sm text-gray-400">Updated</div>
                                </div>
                                <div className="text-center p-4 bg-gray-800/50 rounded-lg">
                                    <div className="text-2xl font-bold text-orange-500">6+</div>
                                    <div className="text-sm text-gray-400">Months Exp</div>
                                </div>
                                <div className="text-center p-4 bg-gray-800/50 rounded-lg">
                                    <div className="text-2xl font-bold text-orange-500">15+</div>
                                    <div className="text-sm text-gray-400">Technologies</div>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-3">
                                <Badge variant="secondary" className="bg-green-500/20 text-green-400 border-green-500/30">
                                    Live Projects
                                </Badge>
                                <Badge variant="secondary" className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                                    Full Stack
                                </Badge>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <Button className="flex-1 bg-orange-500 hover:bg-orange-600">
                                    <Download className="w-4 h-4 mr-2" />
                                    Download PDF Resume
                                </Button>
                                <Button variant="outline" className="flex-1 border-gray-700 hover:bg-gray-800">
                                    <ExternalLink className="w-4 h-4 mr-2" />
                                    Preview Online
                                </Button>
                            </div>

                            <p className="text-sm text-gray-400 text-center">
                                For any queries regarding my resume, feel free to contact me
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="py-20 px-6 bg-[#0d1424]">
                <div className="container mx-auto">
                    <h2 className="text-4xl md:text-5xl font-bold text-center mb-8">
                        Get In <span className="text-orange-500">Touch</span>
                    </h2>
                    <p className="text-center text-gray-400 mb-16 max-w-2xl mx-auto">
                        I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
                    </p>

                    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        <Card className="bg-[#1a1f35] border-gray-700 hover:border-orange-500 transition-all">
                            <CardHeader>
                                <Mail className="w-8 h-8 text-orange-500 mb-4" />
                                <CardTitle className="text-gray-300">Email</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <a href="payalyadav08082005@gmail.com" className="text-gray-400 hover:text-orange-500 transition-colors">
                                    payalyadav08082005@gmail.com
                                </a>
                            </CardContent>
                        </Card>

                        <Card className="bg-[#1a1f35] border-gray-700 hover:border-orange-500 transition-all">
                            <CardHeader>
                                <Phone className="w-8 h-8 text-orange-500 mb-4" />
                                <CardTitle className="text-gray-300">Phone</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <a href="tel:+916378030371" className="text-gray-400 hover:text-orange-500 transition-colors">
                                    +91 6378030371
                                </a>
                            </CardContent>
                        </Card>

                        <Card className="bg-[#1a1f35] border-gray-700 hover:border-orange-500 transition-all">
                            <CardHeader>
                                <MapPin className="w-8 h-8 text-orange-500 mb-4" />
                                <CardTitle className="text-gray-300">Location</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-gray-400">Jaipur, Rajasthan, India</p>
                            </CardContent>
                        </Card>

                        <Card className="bg-[#1a1f35] border-gray-700">
                            <CardHeader>
                                <CardTitle className="text-orange-500 mb-4">Connect With Me</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <a href="https://github.com/payalyadav1" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-400 hover:text-orange-500 transition-colors">
                                    <Github className="w-5 h-5" />
                                    <div>
                                        <div className="font-medium">GitHub</div>
                                        <div className="text-sm">@payalyadav1</div>
                                    </div>
                                </a>
                                <a href="https://www.linkedin.com/in/payal-yadav-b92848389" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-400 hover:text-orange-500 transition-colors">
                                    <Linkedin className="w-5 h-5" />
                                    <div>
                                        <div className="font-medium">LinkedIn</div>
                                        <div className="text-sm">Payal Yadav</div>
                                    </div>
                                </a>
                            </CardContent>
                        </Card>
                    </div>

                    <div className="text-center mt-12">
                        <Button size="lg" className="bg-orange-500 hover:bg-orange-600">
                            <Mail className="w-5 h-5 mr-2" />
                            Send Me an Email
                        </Button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-8 px-6 border-t border-gray-800">
                <div className="container mx-auto text-center text-gray-400">
                    <p>© 2024 payal yadav. All rights reserved.</p>
                    <p className="text-sm mt-2">Built with React, Tailwind CSS & Shadcn UI</p>
                </div>
            </footer>
        </div>
    );
}