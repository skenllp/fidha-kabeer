# Setup: RSVP sheet and wishes

Upload index.html, config.js, hero-clouds-sound.mp4, hero-poster.jpg and gate-bg.jpg to your host (for example GitHub Pages). Replies and wishes only save when the site is hosted online.

## 1. RSVPs into Google Sheets
1. Create a new Google Sheet.
2. Extensions > Apps Script (open it from inside the Sheet). Delete the sample code and paste the contents of apps-script.gs. Save. If you made the script from script.google.com instead, paste the Sheet ID into SPREADSHEET_ID at the top.
3. Deploy > New deployment > type Web app. Execute as: Me. Who has access: Anyone. Deploy and allow access.
4. Copy the Web app URL and paste it as SHEETS_URL in config.js.
5. Open the Web app URL in a browser. It should say "RSVP endpoint is working".
6. Each RSVP now adds a row (time, name, attending, guests) to a tab named RSVP.
If you change the script later, deploy a new version so the URL serves the change.

## 2. Wishes with Firebase
1. Go to console.firebase.google.com, create a project, then add a Web app (</>).
2. Copy apiKey, authDomain, projectId and appId into FIREBASE in config.js.
3. Build > Firestore Database > Create database (production mode).
4. Rules tab: paste the rules below and Publish.

rules_version = '2';
service cloud.firestore {
  match /databases/{db}/documents {
    match /wishes/{id} {
      allow read: if true;
      allow create: if request.resource.data.keys().hasOnly(['name','text','createdAt'])
        && request.resource.data.name is string && request.resource.data.name.size() > 0 && request.resource.data.name.size() <= 60
        && request.resource.data.text is string && request.resource.data.text.size() > 0 && request.resource.data.text.size() <= 400;
      allow update, delete: if false;
    }
  }
}

Anyone can read and add wishes; nobody can edit or delete them from the site. Delete unwanted wishes in the Firebase console. The Firebase web keys are meant to be public.
