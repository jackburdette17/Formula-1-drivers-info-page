# Formula-1-drivers-info-page

F1 2026 Teams and Drivers

A simple static website that shows the 11 Formula 1 teams for the 2026 season. Click a team logo to see a short team bio and the team's two drivers.

Built with plain HTML, CSS, and JavaScript. No frameworks or build tools.

Created by Jack Burdette (@jackburdette17).

Live site: https://jackburdette17.github.io/Formula-1-drivers-info-page/

How it works
index.html shows a grid of team logos.
Clicking a logo opens team.html?team=<teamid>, which shows the team's logo, a short bio, and its two drivers.

All team and driver information lives in one file, data.js.

Files
File	Purpose
index.html	Home page with the team logo grid
team.html	Team page (loads the right team from the URL)
data.js	All teams, bios, and drivers
style.css	Shared styling for both pages
<teamid>.jpg	Team logos (e.g. mercedes.jpg, astonmartin.jpg)

Image filenames must be all lowercase and end in .jpg, because GitHub Pages is case-sensitive.

Run locally

Download or clone the folder, then open index.html in a web browser.

Publish with GitHub Pages
Upload all files to the root of a public GitHub repository.
Go to Settings > Pages.
Set the source to Deploy from a branch, choose main and / (root), then save.
Your site will appear at https://jackburdette17.github.io/<repo-name>/ (for example, https://jackburdette17.github.io/githubhtmllab/).
Editing
To change a team bio or driver name, edit data.js.
Lines marked // VERIFY in data.js should be fact-checked.
To change a logo, replace the .jpg with a new one using the same filename.
If images are ever moved to a subfolder, change the IMAGE_PATH setting at the top of data.js.
Notes


For this assignment, the parts of it I did by hand were:
The driver descriptions
The team descriptions
Assigning colors
Uploading images
setting a base code framework for claude.

What was done by AI:
The intricate details of making the different parts "clickable" inside the website
building the rest of the code around the descriptions and driver images.
