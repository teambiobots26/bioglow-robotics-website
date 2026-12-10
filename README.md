# BIOGLOW — Complete FIRST LEGO League Website

A multi-page static website built with HTML5, CSS3, and vanilla JavaScript. The visual theme follows the BIOGLOW concept: deep navy/royal blue, neon green glow accents, cyan highlights, geometric patterns, and rounded cards.

## Included pages

- `index.html` — Homepage, team group photo, member spotlight carousel, season overview, and section cards.
- `team.html` — Team member profiles, coaches/mentors, and team history.
- `robot-design.html` — Robot overview, attachments, design iterations, programming approach, and code examples.
- `innovation.html` — Problem statement, research, interviews, solution, prototypes, and testing.
- `core-values.html` — Discovery, Innovation, Impact, Inclusion, Teamwork, and Fun.
- `gallery.html` — Filterable photo gallery, Google Drive video embeds, and season highlights.
- `assets/css/style.css` — Shared responsive styling.
- `assets/js/site.js` — Navigation, Google Drive integration, carousel, filters, and lightbox.

## 1. Add your Google Drive photos and videos

The sample IDs in `assets/js/site.js` are placeholders, not real public files. Replace them with your own Drive file IDs.

A typical Google Drive share link looks like:

`https://drive.google.com/file/d/1AbCdefGHIjkLMNopQRstuVWxyz12345/view?usp=sharing`

The file ID is the part after `/d/` and before `/view`:

`1AbCdefGHIjkLMNopQRstuVWxyz12345`

For every image/video that you want publicly visible:
1. Open the file in Google Drive.
2. Click **Share**.
3. Under **General access**, choose **Anyone with the link**.
4. Set permission to **Viewer**.
5. Copy the file ID from the share URL.

Important: only make media public if you have permission and it is appropriate to share. This website is a static public site; anyone who can access the page may be able to view publicly shared media.

## 2. Where to replace IDs

Open `assets/js/site.js` in VS Code and search for `_ID`.

Examples:
- `TEAM_GROUP_PHOTO_ID` — homepage team group photo.
- `ROBOT_HERO_PHOTO_ID` — season banner robot photo.
- `MEMBER_1_PHOTO_ID` ... `MEMBER_4_PHOTO_ID` — carousel and team profile photos.
- `ATTACHMENT_1_PHOTO_ID` ... — robot attachments.
- `ROBOT_RUN_VIDEO_ID` — robot video.
- `INNOVATION_PRESENTATION_VIDEO_ID` — innovation presentation.

The homepage carousel's names, roles, awards, and photos are in the `TEAM_MEMBERS` array near the top of `assets/js/site.js`. Edit those values to match your real team. Add more objects to the array if you have more members.

The Gallery page photos and videos are in `GALLERY_PHOTOS` and `GALLERY_VIDEOS` arrays in the same file.

## 3. Add more team members

In `assets/js/site.js`, add an object to `TEAM_MEMBERS`:

```js
{ name: "Student Name", role: "Robot Builder", award: "Team award", photo: "YOUR_DRIVE_FILE_ID" }
```

The carousel will automatically add a dot and include the new member.

For the Team page, duplicate one `<article class="person-card">` block in `team.html` and update the member's name, role, description, and `data-drive-id`.

## 4. Preview locally

Open `index.html` in a browser. If the browser blocks local file behavior, run a local server from the project folder:

`python -m http.server 8000`

Then open:

`http://localhost:8000`

## 5. Publish using GitHub Pages

1. Create a GitHub repository, for example `bioglow-website`.
2. Upload all files and folders from this project (not just the ZIP).
3. Open repository **Settings → Pages**.
4. Under Build and deployment, choose **Deploy from a branch**.
5. Choose branch `main` and folder `/ (root)`, then Save.
6. Wait for the Pages URL to appear.

## Google Drive technical notes

- Photo previews use `https://drive.google.com/thumbnail?id=FILE_ID&sz=w1200`.
- Video embeds use `https://drive.google.com/file/d/FILE_ID/preview`.
- Direct fallback links use `https://drive.google.com/file/d/FILE_ID/view`.
- Google Drive is not a dedicated image CDN. Thumbnail previews and video embedding can vary by file type, sharing policy, organization restrictions, and Google's service changes. Keep the "Open in Google Drive" fallback for videos and gallery originals.
- If an embed does not display, test the share link in a private/incognito window and verify that the file is shared as Anyone with the link — Viewer.
- Do not use private student information, phone numbers, home addresses, or media without permission.

## Customization

- Colors are CSS variables at the top of `assets/css/style.css`.
- Change the text directly in the relevant HTML page.
- Shared header/footer and responsive menu styling are in the common CSS and JS.
- This is a static website: it does not require a database, server-side code, or API key.
