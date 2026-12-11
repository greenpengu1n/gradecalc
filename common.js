"use strict";

/* ============================================================
   common.js - shared page skeleton for all pages of the site
   ------------------------------------------------------------
   Put this file next to your HTML pages.

   Usage in any page:

   <!DOCTYPE html>
   <html lang="en">
   <head>
   <script src="common.js"></script>
   <script>writePageStart("Page title");</script>
   </head>
   <body>
     ... your content ...

   <script>closePage();</script>
     ... your page-specific script ...
   </body>
   </html>

   writePageStart writes the favicon, meta tags, title, then
   opens <body> (black bg, white text) and the centered wrapper.
   closePage closes the wrapper and writes the shared footer.

   Change head/page/footer markup HERE, and every page updates.
   ============================================================ */

// Writes everything from the favicon to the opening page wrapper.
// Call this ONCE, inside <head>, right after loading common.js:
//   <script>writePageStart("Page title");</script>
function writePageStart(title) {
    document.write(
        '<link rel="icon" href="https://github.com/greenpengu1n/gradecalc/blob/main/gradecalc%20icon.png?raw=true">' +
        '<meta charset="utf-8">' +
        '<meta name="viewport" content="width=device-width, initial-scale=1">' +
        '<title>' + title + '</title>' +
        '</head>' +
        '<body bgcolor="#000000" text="#ffffff" link="#ffffff" vlink="#ffffff">' +
        '<center>' +
        '<font size="4.5">'
    );
}


// Closes the page wrapper and writes the shared footer.
function closePage() {
    document.write('</font>');
    document.write('</center>');
    writeFooter();
   
}

// The shared footer, identical on every page.
function writeFooter() {
    document.write('<!-- footer -->' +
    '<div style="position:fixed; bottom:0; left:0; right:0; background:#000000; border-top:2px solid #444444;">' +
    '<table border="0" width="100%" cellpadding="6" cellspacing="0">' +
    '<tr>' +

    '<td align="center" valign="top" width="33%">' +
      '<a href="index.html">Home</a><br><br>' +
      '<a href="about.html">About</a><br><br>' +
    '</td>' +

    '<td align="center" valign="top" width="33%">' +
      '<a href="https://github.com/greenpengu1n/gradecalc">Source code</a><br><br>' +
    '</td>' +

    '<td align="center" valign="top" width="33%">' +
      '<a href="mailto:support@artem-gradecalc.online"> Contact me</a><br><br>' +
      '<a href="facts.html">Fun facts</a><br><br>' +
    '</td>' +

    '</tr>' +
    '</table>' +
    '</div>');
}
