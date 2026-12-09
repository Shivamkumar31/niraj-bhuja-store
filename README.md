# Niraja Bhuja Store

Extract the ZIP. Open this folder in VS Code and use a terminal with Node.js 22 or 24 and npm installed.

    npm ci
    npm run dev

Open http://localhost:3000 (or the URL printed in your terminal). Stop with Ctrl+C.

## Share a demo

The included out folder is prebuilt. Upload its contents to a static host at the domain root with index.html at the top level. Send the resulting HTTPS link. Opening index.html directly from the filesystem will not load assets correctly.

Alternatively, import this project into a hosting service with Node.js support. Use npm ci, npm run build and output directory out. For a local production preview run npm run build then npm start.

## Personalise

Edit store.json. Text pairs are English then Hindi. Prices are rupees in the same order as weights. Add a product by copying a product entry and using a unique image path. Replace images in public with the same filenames or update the paths in JSON. If renaming, edit the wordmark and introductory copy in pages/index.js and replace the shop sign photo. Colours and layout are in style.css.

Leave demo true for mockups. This suppresses indexing and keeps contact details inactive. Enquiries can be copied. Before going live verify all details, images, prices, contact permissions and copy, then set demo to false to enable phone and email links. Email opens the visitor's email app. There is no automatic sending, checkout, database server or payment collection.

After edits run npm run build and upload the new out contents. Do not edit generated files in out directly.
