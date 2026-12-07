# Blue Sunflower Confession Website

A three-chapter personal letter website:
1. Reasons you like her
2. Your realization after reading the paper
3. A numeric passkey unlocks an envelope animation and the final letter

## 1. Personalize Chapters 1 and 2
Open `script.js` and edit the `CONTENT` object:
- `reasons`: the three reason cards
- `realization`: the text in Chapter 2

The final letter is intentionally **not** stored in the browser code.

## 2. Deploy to Vercel
1. Create a GitHub repository and upload the contents of this folder.
2. Sign in at https://vercel.com/ and choose **Add New → Project**.
3. Import your GitHub repository and deploy.
4. In Vercel, open **Project → Settings → Environment Variables**.
5. Add:
   - `PASSKEY` = your numeric passkey (set it to `0303` if that's the intended key)
   - `FINAL_LETTER` = your complete final letter
6. Redeploy after adding or changing environment variables.

Do not put the passkey or final letter in `script.js`, HTML, or any other public file.

## 3. QR code
After deployment, copy the public Vercel URL. Generate a QR code that points to that exact URL. Test the QR code from a phone that is not logged into your hosting account.

## Important security note
This starter keeps the passkey and final letter on the server rather than in the public page source. A simple serverless function does not provide durable rate limiting by itself. Before sharing widely, enable request-rate protection through your hosting provider or add a managed rate-limiting service. Also remember that anyone who knows the passkey can read the letter, and the recipient can share it.

## Local preview
Install Node.js, then run:
```bash
npm install -g vercel
vercel dev
```
Set `PASSKEY` and `FINAL_LETTER` in your local `.env` file for local testing. Never commit `.env` to GitHub.
