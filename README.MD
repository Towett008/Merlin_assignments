 ## Live deployed Link
 https://towett008.github.io/Merlin_assignments/
# Personal Portfolio Website
This is a simple and responsive **personal portfolio website** built using **HTML, CSS, and JavaScript**.  
It introduces who I am, highlights my soft skills, and provides smooth interactive features such as a profile image slideshow and animated text.

---

## Pages Overview

### Home Page (`index.html`)
- Displays my name and title: *"Hello, I’m Cynthia Chepkorir – An Aspiring Software Developer"*
- Features two main buttons:  
  - ** Download Resume**  
  - ** View Projects**
- Includes a **profile image slideshow** (with “Next” and “Prev” buttons).  
- Shows social links to **GitHub**, **LinkedIn**, and **Email** with Font Awesome icons.
- Lists **Soft Skills** such as consistency, problem solving, and adaptability.
- A **footer** contains quick links, contact info, and location (Nairobi, Kenya).

###  About Page (`Public/about.html`)
- Contains a short introduction with a **typewriter text animation** that loops through messages like:
  - “I build simple, useful web experiences.”
  - “I enjoy learning HTML, CSS, and JavaScript.”
- Includes a **“Show More / Show Less”** button that toggles extra content under *My Journey*.
- Lists **Areas of Interest**: Web Development, AI, Blockchain, and Scalable Solutions.
- Has a consistent header, footer, and color scheme with the Home page.

---

##  CSS Styling

###  `css/style.css` (Home Page)
- Defines the **theme colors** with custom variables (`--accent`, `--main-bg`, `--footer-bg`, etc.)
- Uses **CSS Grid** for layout:
This neatly places text, image, socials, and soft skills side-by-side.
- Adds **hover effects** to buttons and social links.
- Styles the profile picture inside a **circular frame** bordered by the accent color.
- Ensures **mobile responsiveness** with media queries (max-width: 768px).

###  `css/about.css` (About Page)
- Matches the same color palette and fonts for visual consistency.
- Styles the content in a centered white card layout.
- Formats lists and sections for clean readability.
- Includes responsive adjustments for smaller screens.

---

##  JavaScript Functionality

###  `js/script.js`
Handles the **image slideshow** on the home page:
- Fades out the image, switches to the next one, then fades back in.
- Allows navigation with **Prev / Next buttons** and **arrow keys**.
- Keeps the transition smooth with a `setTimeout` and `opacity` transition.

###  `js/about.js`
Adds two dynamic behaviors:
1. **Typewriter Animation** — types and erases text from a list of messages in a loop.
2. **Show More / Show Less Button** — toggles visibility of extra paragraphs in the “My Journey” section.

---

##  Folder Structure

