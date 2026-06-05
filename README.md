# Forthen

Marketing site for Forthen, AI integration and advisory for white-collar firms.

This is a plain static site (HTML, CSS, one small JavaScript file). There is no build step.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The main page (all sections). |
| `thankyou.html` | Confirmation page shown after a CV application is sent. |
| `styles.css` | All styling. |
| `script.js` | Navigation, scroll animations, contact form submission. |
| `assets/` | Logo and favicon. |

## Running locally

Open `index.html` in a browser, or run a tiny local server:

```bash
python3 -m http.server 4321
# then visit http://localhost:4321
```

## Forms and email

Both forms post to [FormSubmit](https://formsubmit.co), which emails submissions to
`ollie@forthen.uk`. No account is needed.

First time only: submit each form once, then check that inbox for a FormSubmit
"Activate Form" email and click the button. After that, submissions arrive automatically.

To change the destination address, edit the two form `action` URLs in `index.html`.

## Deploying to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, "Add New Project" and import the repo.
3. Framework preset: "Other". Leave build command empty and output directory as the root.
4. Deploy.

After the custom domain is attached, update the `_next` value in the hiring form
inside `index.html` to `https://YOUR-DOMAIN/thankyou.html`.
