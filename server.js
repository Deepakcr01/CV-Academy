const express = require('express');
const app = express();
const path = require('path');
const PORT = process.env.PORT || 3050;


app.use(express.static('public'));
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');


app.get('/', (req, res) => {
    res.render('index');
})
app.get('/MERN-Stack-Development', (req, res) => {
    res.render('course', {
        title: "MERN Stack Development Course | CodeVista Academy",
        h1: "MERN Stack Developer",
        p: "Become a full-stack developer by building dynamic web applications with MongoDB, Express.js, React, and Node.js.",
        img: "https://thumbs.dreamstime.com/b/vector-illustration-full-stack-developer-working-computer-professional-programmer-coding-website-creation-proccess-172914142.jpg",
        stat: Math.floor(Math.random() * 100) + 100,
        h2: "Frontend with React",
        p2: "Create reusable components, manage state, handle events, and build modern user interfaces.",
        h3: "Backend with Node.js & Express",
        p3: "Develop REST APIs, implement authentication, and connect frontend applications to backend services.",
        h4: "MongoDB & Full-Stack Projects",
        p4: "Design databases, integrate all MERN technologies, and deploy complete full-stack applications.",
        price: 39999,
        save: 24000,
        disPrice: 15999,
        course: "MERN Stack Development",
        syllabus: "(MongoDB, Express.js, React, Node.js, REST APIs, Authentication, Deployment)"


    });
})
app.get('/Frontend-Development', (req, res) => {
    res.render('course', {
         title: "Frontend Development Course | CodeVista Academy",
        h1: "Frontend Developer",
        p: "Build responsive, interactive, and modern websites using HTML, CSS, JavaScript, and frontend frameworks.",
        img: "https://img.magnific.com/free-vector/frontend-development-concept-website-interface-design-improvement-web-page-programming-coding-testing-it-profession-isolated-flat-vector-illustration_613284-2357.jpg?semt=ais_hybrid&w=740&q=80",
        stat: Math.floor(Math.random() * 100) + 100,
        h2: "HTML & CSS Foundations",
        p2: "Learn semantic HTML, modern CSS, Flexbox, Grid, responsive layouts, and animations.",
        h3: "JavaScript & DOM",
        p3: "Master JavaScript fundamentals, DOM manipulation, events, APIs, and interactive web experiences.",
        h4: "Projects & Deployment",
        p4: "Build real-world website projects, optimize performance, and deploy your work online.",
        price: 14999,
        save: 5000,
        disPrice: 9999,
        course: "Frontend Development",
        syllabus: "(HTML, CSS, JavaScript, Responsive Design, DOM, APIs)"


    });
})
app.get('/Programming-Fundamentals', (req, res) => {
    res.render('course', {
         title: "Programming Fundamentals Course | CodeVista Academy",
        h1: "Programming Foundations",
        p: "Develop strong logical thinking and problem-solving skills by learning the core concepts behind programming.",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIawLeBgCPFYTVl7_ccfGMAwJci3iwmggegFxqz4jN0A&s=10",
        stat: Math.floor(Math.random() * 100) + 100,
        h2: "Logic & Basic Concepts",
        p2: "Understand algorithms, flowcharts, variables, data types, operators, and input/output.",
        h3: "Conditions, Loops & Functions",
        p3: "Learn decision-making, repetition, functions, arrays, and structured problem-solving.",
        h4: "Problem Solving & Practice",
        p4: "Solve coding challenges and build small programs to strengthen your programming logic.",
        price: 7999,
        save: 2000,
        disPrice: 5999,
        course: "Programming Fundamentals",
        syllabus: "(Algorithms, Flowcharts, Variables, Operators, Conditions, Loops, Functions, Arrays)"
   


    });
})
app.get('/Python-Programming', (req, res) => {
    res.render('course', {
        
        title: "Python Programming Course | CodeVista Academy",
        h1: "Python Developer",
        p: "Learn Python from the ground up and develop practical programming skills through hands-on exercises and projects.",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR28V8INnCIvfOPBow76ToKNv_i8V-MfetSkCgxuY3qFQ&s=10",
        stat: Math.floor(Math.random() * 100) + 100,
        h2: "Python Fundamentals",
        p2: "Understand variables, data types, operators, input/output, conditions, and loops.",
        h3: "Functions & Data Structures",
        p3: "Work with functions, lists, tuples, dictionaries, sets, modules, and exception handling.",
        h4: "Practical Python Projects",
        p4: "Apply your skills by building automation scripts, utility applications, and beginner-friendly projects.",
        price: 12999,
        save: 4000,
        disPrice: 8999,
        course: "Python Programming",
        syllabus: "(Syntax, Variables, Conditions, Loops, Functions, Data Structures, OOP, Projects)"
    


    });
})
app.get('/SQL-&-Database-Basics', (req, res) => {
    res.render('course', {
         title: "SQL & Database Basics Course | CodeVista Academy",
        h1: "SQL & Database Specialist",
        p: "Learn how to store, retrieve, organize, and manage data using SQL and relational database systems.",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZRCDHD1qMZfPpZbhTxERW11xd_JpRE5ZRfq_FRXW2Gw&s=10",
        stat: Math.floor(Math.random() * 100) + 100,
        h2: "Database Fundamentals",
        p2: "Understand tables, rows, columns, data types, primary keys, foreign keys, and relationships.",
        h3: "SQL Queries & Joins",
        p3: "Practice SELECT, INSERT, UPDATE, DELETE, filtering, sorting, aggregate functions, and JOIN operations.",
        h4: "Database Projects",
        p4: "Build practical database solutions, create related tables, and connect databases to applications.",
        price: 9999,
        save: 3000,
        disPrice: 6999,
        course: "SQL & Database Basics",
        syllabus: "(PostgreSQL, CRUD, Constraints, Filtering, Aggregates, Joins, Relationships)"
    


    });
})
app.get('/UI-UX-Design', (req, res) => {
    res.render('course', {
          title: "UI/UX Design Course | CodeVista Academy",
        h1: "UI/UX Designer",
        p: "Design intuitive digital experiences by combining visual design, user research, wireframing, and interactive prototyping.",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtgr0cDdtqDSOqVlr-nS5ESZ4UIItVkYt63bQ9PHPFqg&s=10",
        stat: Math.floor(Math.random() * 100) + 100,
        h2: "Design Principles & Research",
        p2: "Learn color theory, typography, visual hierarchy, user research, and user-centered design.",
        h3: "Wireframing & Prototyping",
        p3: "Create wireframes, interactive prototypes, design systems, and reusable components using Figma.",
        h4: "Portfolio & Case Studies",
        p4: "Design complete website and app interfaces and present your work through professional case studies.",
        price: 19999,
        save: 7000,
        disPrice: 12999,
        course: "UI/UX Design",
        syllabus: "(Design Principles, Figma, Wireframing, Prototyping, Design Systems, User Research)"
   


    });

})

app.get('/enrollment',(req,res)=>{
    res.render('enrollment',{
         course: "UI/UX Design",
    })
});
app.get('/success',(req,res)=>{
    res.render('success',{
         course: "UI/UX Design",
    })
});


app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});