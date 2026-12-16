# Johnray Banggay | Portfolio

Personal portfolio of **Johnray Banggay**, a full-stack and game developer and BS Information Technology student at the University of the Visayas (expected graduation 2027), based in Talisay, Cebu, Philippines. I'm looking for an internship where I can work on real projects and learn from an experienced team.

The site is a single, fast static page with a monochrome "glass" design and dark and light themes.

<!-- Add your live link here once it is deployed -->
<!-- **Live site:** https://your-username.github.io/your-repo/ -->

![Opera, a game made with Unity](assets/images/projects/opera-title.webp)

## Projects

| Project | Stack | Links |
| --- | --- | --- |
| **Flood Control** | Godot, 2D platformer, Windows and Android | [Play on itch.io](https://johnweakii.itch.io/flood-control) |
| **Opera** | Unity, 3D horror puzzle, Windows | [Play on itch.io](https://johnweakii.itch.io/opera) |
| **Smart Study Planner** | Android Studio, Kotlin, mobile app | [Source code](https://github.com/johnweakII/FinalProject_SmartStudyPlanner_Banggay) |

- **Flood Control:** floodwaters are rising. Climb out of the drainage system, dodge enemies and obstacles, and use a glider and boosts to survive.
- **Opera:** trapped in a dark bunker, find the passkey on six computers using Wordle-style clues while a mysterious lady hunts you.
- **Smart Study Planner:** an Android app that helps students manage courses, tasks and a calendar, with today, tomorrow and next 7 days views.

I also take freelance work on [Upwork](https://www.upwork.com/freelancers/~018413e5022d893fe5).

## Skills and tools

- **Front-end:** HTML, CSS, JavaScript, Bootstrap, ReactJS
- **Back-end:** PHP, Laravel, CodeIgniter, Node.js, Express.js, EJS, ASP.NET, Laragon
- **Database:** MySQL, SQL, MongoDB, Firebase
- **Languages and game development:** C, C++, C#, Java, Kotlin, Python, Godot, Unity
- **Tools:** VS Code, Android Studio, GitHub, Postman, Unity, Figma, Canva, Claude, ChatGPT

## About this site

- Plain HTML, CSS and JavaScript with Bootstrap 5, Bootstrap Icons and AOS (scroll reveal). No build step and no framework.
- Responsive from small phones to wide desktops, with dark and light themes (the choice is remembered).
- Built to be light: no background animations, backdrop blur only on the header and mobile menu, off-screen sections skipped until needed, lazy-loaded WebP images, and self-hosted fonts.
- Respects `prefers-reduced-motion` and has visible keyboard focus.
- Contact form sends through [Formspree](https://formspree.io) without leaving the page.

## Project structure

```
.
├── index.html
├── README.md
└── assets
    ├── css        style.css (theme and layout), Bootstrap, Bootstrap Icons, AOS
    ├── js         script.js (theme, scroll handler, contact form), Bootstrap, AOS
    ├── fonts      Rubik, Playfair Display, Agustina, Bootstrap Icons (self-hosted)
    └── images     profile photos, project screenshots, skill and tool icons
```

## Run locally

Open `index.html` in a browser, or serve the folder (recommended, so the contact form and font preloading behave like the live site):

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

## Deploy on GitHub Pages

1. Push this folder to a GitHub repository.
2. Go to **Settings > Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select your `main` branch and the `/ (root)` folder, then save.
4. After a minute your site is live at `https://<your-username>.github.io/<repo-name>/`.

## Customize

- **Text and links:** edit `index.html`. Each section has a comment above it (Hero, About, Skills, Tools, Projects, Contact).
- **Add a project:** copy one `project-card` block in the Projects section, then change the title, stack, description, banner image and links.
- **Add a skill:** add a `skill-chip` line to the right group in the Skills section (Front-end, Back-end, Database, or Languages) and put its SVG icon in `assets/images/skills`.
- **Add a tool:** copy a `tool` block in the Tools section and add its SVG icon to `assets/images/tools`.
- **Colors and effects:** the theme values are at the top of `assets/css/style.css` (the two `[data-bs-theme]` blocks).
- **Contact form:** the form action in `index.html` points to a Formspree form. Replace the ID with your own if you fork this project.

## Contact

- Email: [johnraybanggay@gmail.com](mailto:johnraybanggay@gmail.com)
- LinkedIn: [johnray-banggay](https://www.linkedin.com/in/johnray-banggay-25791a456/)
- GitHub: [johnweakII](https://github.com/johnweakII)
- itch.io: [johnweakii.itch.io](https://johnweakii.itch.io)

## Credits

Based on the open-source [My-Portfolio](https://github.com/itsvijaysingh/My-Portfolio) template by Vijay Singh. Brand icons from Simple Icons (CC0), with simplified stand-in icons for Unity and Postman. Fonts: Playfair Display and Rubik (SIL OFL). Libraries: Bootstrap, Bootstrap Icons, AOS.
