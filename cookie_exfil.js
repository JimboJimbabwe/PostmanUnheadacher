(function () {
  const raw = document.cookie;

  if (!raw) {
    console.warn('document.cookie is EMPTY. Either no cookies are set, or every cookie here is HttpOnly (JS cannot see those). Check Network tab → Request Headers → Cookie instead.');
    return;
  }

  const pairs = raw.split('; ');

  console.log('%c--- Individual cookies (JS-visible only — HttpOnly cookies will NOT appear here) ---', 'font-weight:bold;color:#555');
  pairs.forEach((p, i) => console.log(`[${i}] ${p}`));

  console.log('%c--- Full Cookie header block (copy this whole line into Postman) ---', 'font-weight:bold;color:#555');
  console.log(raw);

  // Flag any character outside what Node/Postman will accept in a header
  let suspicious = [];
  for (let i = 0; i < raw.length; i++) {
    const code = raw.charCodeAt(i);
    const ok = code === 0x09 || (code >= 0x20 && code <= 0x7e) || (code >= 0x80 && code <= 0xff);
    if (!ok) suspicious.push({ position: i, char: raw[i], code: '0x' + code.toString(16) });
  }

  if (suspicious.length) {
    console.warn('Invalid header characters found — do NOT paste this into Postman as-is:', suspicious);
  } else {
    console.log('%cClean — no invalid header characters detected.', 'color:green;font-weight:bold');
  }
})();
