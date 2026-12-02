# Yolibert Mendoza Portfolio

This is a responsive, tabbed static portfolio website. Experience lists all eight projects with project-specific photographs extracted from the original portfolio pages. Work Samples shows enlarged first-page previews for the original PDFs; the supplied documents remain unchanged.

The homepage photo is from the Cool Suites Towers A & B project in the supplied portfolio.

Live portfolio: [yolibertmendoza23-spec.github.io/Yolibert-Mendoza-Portfolio](https://yolibertmendoza23-spec.github.io/Yolibert-Mendoza-Portfolio/)

## Preview locally

Open `index.html` directly in a browser. For the most reliable PDF preview behavior, serve the folder with:

```powershell
cd website
py -m http.server 8000
```

Then open `http://localhost:8000`.

## Publish with GitHub Pages

1. Create a GitHub repository.
2. Upload the contents of this `website` folder to the repository root.
3. In the repository, open **Settings > Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the main branch and `/ (root)`, then save.
6. Wait for GitHub Pages to publish the site. Your public URL will appear in the Pages settings.

Do not place the `website` folder inside another folder if it is deployed from the repository root.
